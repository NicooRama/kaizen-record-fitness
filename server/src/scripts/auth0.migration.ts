import mongoose from "mongoose";
import {config} from "../core/config";

/**
 * Pasa los datos de un usuario de authapi (su `_id`, un ObjectId) a su cuenta de
 * Auth0 (el `sub`, p. ej. `google-oauth2|1088...`). Con Auth0 el `userId` de lo
 * que se guarda es el `sub`: sin migrar, el usuario entra y no ve nada suyo.
 *
 * Por defecto solo cuenta lo que cambiaría. Con `--apply` lo escribe.
 *
 *   npx ts-node ./src/scripts/auth0.migration.ts <idAuthapi> <subAuth0> [--apply]
 *
 * Usa el `MONGO_URI` del `.env` del server.
 */
const COLLECTIONS = ['exercises', 'routines', 'trainings', 'runnings'];

const main = async () => {
    const [oldUserId, newUserId] = process.argv.slice(2).filter(arg => !arg.startsWith('--'));
    const apply = process.argv.includes('--apply');
    if (!oldUserId || !newUserId) {
        console.error('Uso: npx ts-node ./src/scripts/auth0.migration.ts <idAuthapi> <subAuth0> [--apply]');
        process.exit(1);
    }

    await mongoose.connect(config.mongoUri, {useNewUrlParser: true, useUnifiedTopology: true});
    const db = mongoose.connection.db;
    console.log(`${apply ? 'Migrando' : 'Simulando (sin --apply)'}: ${oldUserId} -> ${newUserId}`);

    for (const name of COLLECTIONS) {
        const collection = db.collection(name);
        const filter = {userId: oldUserId};
        if (apply) {
            const result = await collection.updateMany(filter, {$set: {userId: newUserId}});
            console.log(`  ${name}: ${result.modifiedCount} actualizados`);
        } else {
            console.log(`  ${name}: ${await collection.countDocuments(filter)} a actualizar`);
        }
    }

    await mongoose.disconnect();
};

main().catch(error => {
    console.error(error);
    process.exit(1);
});
