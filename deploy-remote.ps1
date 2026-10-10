<#
.SYNOPSIS
    Deploys kaizen-record-fitness on the remote host via SSH.

.DESCRIPTION
    Connects to 192.168.1.38:22 as user "consus", then on the remote host:
      1. cd ~/Projects/kaizen-record-fitness (o DEPLOY_PROJECT_DIR)
      2. git pull origin master
      3. build + up de los servicios pedidos (todos por defecto)
    Waits for the remote command to finish and prints SUCCESS or ERROR
    based on its exit code.

.PARAMETER Password
    The SSH password for the "consus" user. Required.

.PARAMETER Service
    Servicios de docker-compose a redeployar. Sin este parametro se redeploya
    todo con `npm run deploy:docker`.

.EXAMPLE
    .\deploy-remote.ps1 -Password "myPassword"

.EXAMPLE
    .\deploy-remote.ps1 -Password "myPassword" -Service app

.NOTES
    Requires plink (PuTTY) on PATH. Windows' built-in ssh.exe cannot accept
    a password as a command-line argument, so plink is used instead.
    Install with: winget install PuTTY.PuTTY
#>

param(
    [Parameter(Mandatory = $true, HelpMessage = "SSH password for user 'consus'")]
    [string]$Password,

    [Parameter(Mandatory = $false)]
    [string[]]$Service = @()
)

$ErrorActionPreference = "Stop"

$RemoteHost = "192.168.1.38"
$RemotePort = 22
$RemoteUser = "consus"
# La carpeta del repo en el host; se pisa con DEPLOY_PROJECT_DIR si está en otro lado.
$ProjectDir = if ($env:DEPLOY_PROJECT_DIR) { $env:DEPLOY_PROJECT_DIR } else { "~/Projects/kaizen-record-fitness" }
$EnvFile = ".env.production"

# Verify plink is available.
if (-not (Get-Command plink -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: 'plink' was not found on PATH." -ForegroundColor Red
    Write-Host "Install PuTTY (which provides plink), e.g.: winget install PuTTY.PuTTY" -ForegroundColor Yellow
    exit 1
}

# Los nombres se interpolan en un comando de shell remoto: solo nombres de
# servicio de compose, nada mas.
foreach ($name in $Service) {
    if ($name -notmatch '^[a-z0-9][a-z0-9_.-]*$') {
        Write-Host "ERROR: Invalid service name: $name" -ForegroundColor Red
        exit 1
    }
}

# Se validan contra el compose para cortar un typo antes de abrir la sesion SSH.
$composePath = Join-Path $PSScriptRoot "docker-compose.yml"
if ((Test-Path $composePath) -and $Service.Count -gt 0) {
    $known = @()
    $inServices = $false
    foreach ($line in Get-Content $composePath) {
        if ($line -match '^services:\s*$') { $inServices = $true; continue }
        if ($inServices) {
            if ($line -match '^\S') { break }
            if ($line -match '^  ([a-z0-9][a-z0-9_.-]*):\s*$') { $known += $Matches[1] }
        }
    }
    if ($known.Count -gt 0) {
        $unknown = $Service | Where-Object { $known -notcontains $_ }
        if ($unknown) {
            Write-Host "ERROR: Unknown service(s): $($unknown -join ', ')" -ForegroundColor Red
            Write-Host "Available services: $($known -join ', ')" -ForegroundColor Yellow
            exit 1
        }
    }
}

# Sin servicios se delega en el script de package.json, para no duplicar el
# comportamiento del deploy completo.
if ($Service.Count -gt 0) {
    $names = $Service -join " "
    $compose = "docker compose --env-file $EnvFile"
    $deploy = "$compose build --no-cache $names; $compose up -d $names"
}
else {
    $deploy = "npm run deploy:docker"
}

# Remote command chain. `set -e` aborts on the first failing step so a failed
# git pull won't proceed to the deploy.
$RemoteCommand = "set -e; cd $ProjectDir; git pull origin master; $deploy"

# ${RemoteHost} va con llaves: `$RemoteHost:` lo lee PowerShell como una
# referencia de scope/drive y rompe el parseo del script entero.
Write-Host "Connecting to $RemoteUser@${RemoteHost}:$RemotePort ..." -ForegroundColor Cyan
if ($Service.Count -gt 0) {
    Write-Host "Deploying: $($Service -join ', ')" -ForegroundColor Cyan
}
else {
    Write-Host "Deploying: all services" -ForegroundColor Cyan
}
Write-Host "Running: $RemoteCommand" -ForegroundColor DarkGray
Write-Host ("-" * 60)

# -batch     : never prompt interactively (fail instead of hanging)
# -pw        : password
# -P         : port
# Streams remote stdout/stderr live to this console.
& plink -batch -ssh -P $RemotePort -pw $Password "$RemoteUser@$RemoteHost" $RemoteCommand
$exitCode = $LASTEXITCODE

Write-Host ("-" * 60)

if ($exitCode -eq 0) {
    Write-Host "SUCCESS: Deploy completed on $RemoteHost." -ForegroundColor Green
    exit 0
}
else {
    Write-Host "ERROR: Deploy failed on $RemoteHost (exit code $exitCode)." -ForegroundColor Red
    exit $exitCode
}
