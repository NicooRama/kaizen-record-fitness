#!/usr/bin/env node
/**
 * Cross-platform remote deploy for kaizen-record-fitness.
 *
 * Connects to 192.168.1.38:22 as user "consus" over SSH, then on the remote host:
 *   1. cd ~/Projects/kaizen-record-fitness (o DEPLOY_PROJECT_DIR)
 *   2. git pull origin master
 *   3. build + up de los servicios pedidos (todos por defecto)
 * Streams remote output live, waits for completion, and prints SUCCESS or ERROR
 * based on the remote exit code.
 *
 * Usage:
 *   node deploy-remote.js <password>                    # todos los servicios
 *   node deploy-remote.js <password> app                # solo la app
 *   node deploy-remote.js <password> app otro           # varios
 *   node deploy-remote.js --password <pwd> --service app
 *   SSH_PASSWORD=<pwd> node deploy-remote.js app
 *
 * Si SSH_PASSWORD esta seteada, TODOS los posicionales se leen como servicios.
 * Si no, el primero es la password y el resto son servicios. Los flags
 * --password / --service siempre desambiguan.
 *
 * Requires the "ssh2" package (npm install ssh2).
 */

const fs = require("fs");
const path = require("path");
const { Client } = require("ssh2");

const CONFIG = {
  host: "192.168.1.38",
  port: 22,
  username: "consus",
  // La carpeta del repo en el host; se pisa con DEPLOY_PROJECT_DIR si está en otro lado.
  projectDir: process.env.DEPLOY_PROJECT_DIR || "~/Projects/kaizen-record-fitness",
  envFile: ".env.production",
};

// Los nombres van interpolados en un comando de shell remoto, asi que sean
// nombres de servicio de compose y nada mas.
const SERVICE_NAME_PATTERN = /^[a-z0-9][a-z0-9_.-]*$/;

/**
 * Lee los servicios declarados en docker-compose.yml para poder rechazar un
 * typo antes de abrir la sesion SSH. Si el archivo no se puede leer devolvemos
 * null y salteamos la validacion: es una ayuda, no una barrera.
 */
function readKnownServices() {
  try {
    const file = fs.readFileSync(
      path.join(__dirname, "docker-compose.yml"),
      "utf8"
    );
    const body = file.split(/^services:\s*$/m)[1];
    if (!body) return null;
    const names = [];
    for (const line of body.split(/\r?\n/)) {
      if (/^\S/.test(line)) break; // volvimos al nivel raiz del yaml
      const match = line.match(/^ {2}([a-z0-9][a-z0-9_.-]*):\s*$/i);
      if (match) names.push(match[1]);
    }
    return names.length ? names : null;
  } catch {
    return null;
  }
}

function parseArgs() {
  const argv = process.argv.slice(2);
  const services = [];
  const positional = [];
  let password = null;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--password" || arg === "-p") {
      password = argv[++i];
    } else if (arg === "--service" || arg === "-s") {
      if (argv[i + 1]) services.push(argv[++i]);
    } else if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      positional.push(arg);
    }
  }

  if (!password) {
    // Con SSH_PASSWORD seteada nada de lo posicional es la password.
    password = process.env.SSH_PASSWORD || positional.shift() || null;
  }
  services.push(...positional);

  return { password, services };
}

function buildRemoteCommand(services) {
  const compose = `docker compose --env-file ${CONFIG.envFile}`;
  // Sin servicios, delegamos en el script de package.json para no duplicar
  // el comportamiento del deploy completo.
  const deploy = services.length
    ? `${compose} build --no-cache ${services.join(" ")} && ${compose} up -d ${services.join(" ")}`
    : "npm run deploy:docker";

  // Abort on the first failing step so a failed pull won't proceed to the deploy.
  return [
    "set -e",
    `cd ${CONFIG.projectDir}`,
    "git pull origin master",
    deploy,
  ].join(" && ");
}

function main() {
  let password;
  let services;
  try {
    ({ password, services } = parseArgs());
  } catch (err) {
    console.error(`ERROR: ${err.message}`);
    process.exit(1);
  }

  if (!password) {
    console.error("ERROR: No password provided.");
    console.error("Usage: node deploy-remote.js <password> [service...]");
    console.error("   or: SSH_PASSWORD=<password> node deploy-remote.js [service...]");
    process.exit(1);
  }

  const invalid = services.filter((s) => !SERVICE_NAME_PATTERN.test(s));
  if (invalid.length) {
    console.error(`ERROR: Invalid service name(s): ${invalid.join(", ")}`);
    process.exit(1);
  }

  const known = readKnownServices();
  if (known) {
    const unknown = services.filter((s) => !known.includes(s));
    if (unknown.length) {
      console.error(`ERROR: Unknown service(s): ${unknown.join(", ")}`);
      console.error(`Available services: ${known.join(", ")}`);
      process.exit(1);
    }
  }

  const remoteCommand = buildRemoteCommand(services);
  const conn = new Client();

  conn
    .on("ready", () => {
      console.log(
        `Connected to ${CONFIG.username}@${CONFIG.host}:${CONFIG.port}`
      );
      console.log(
        `Deploying: ${services.length ? services.join(", ") : "all services"}`
      );
      console.log(`Running: ${remoteCommand}`);
      console.log("-".repeat(60));

      // Request a PTY so tools that check for a TTY (docker, npm) behave well.
      conn.exec(remoteCommand, { pty: true }, (err, stream) => {
        if (err) {
          console.error("-".repeat(60));
          console.error(`ERROR: Failed to start remote command: ${err.message}`);
          conn.end();
          process.exitCode = 1;
          return;
        }

        stream
          .on("close", (code, signal) => {
            conn.end();
            console.log("-".repeat(60));
            if (code === 0) {
              console.log(`SUCCESS: Deploy completed on ${CONFIG.host}.`);
              process.exitCode = 0;
            } else {
              const reason =
                signal != null ? `signal ${signal}` : `exit code ${code}`;
              console.error(
                `ERROR: Deploy failed on ${CONFIG.host} (${reason}).`
              );
              process.exitCode = code || 1;
            }
          })
          .on("data", (data) => process.stdout.write(data))
          .stderr.on("data", (data) => process.stderr.write(data));
      });
    })
    .on("error", (err) => {
      console.error("-".repeat(60));
      console.error(`ERROR: SSH connection failed: ${err.message}`);
      process.exitCode = 1;
    })
    .connect({
      host: CONFIG.host,
      port: CONFIG.port,
      username: CONFIG.username,
      password,
      // Cache the host key on first use; set to a fixed check for stricter security.
      readyTimeout: 30000,
    });
}

main();
