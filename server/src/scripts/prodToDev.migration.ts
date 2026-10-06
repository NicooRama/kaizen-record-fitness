import mongoose from "mongoose";
import fs from "fs";

const SOURCE_URI = "mongodb+srv://consus:2idqGx4cVaWdR7J@cluster0.fu8yf.mongodb.net/gym-api?authSource=admin&retryWrites=true&w=majority";
const TARGET_URI = "mongodb+srv://consus:2idqGx4cVaWdR7J@cluster0.fu8yf.mongodb.net/gym-api-dev?authSource=admin&retryWrites=true&w=majority";

const COLLECTIONS = ["exercises", "routines", "trainings"];

const BATCH_SIZE = 200;

interface CollectionSummary {
    collection: string;
    sourceCount: number;
    targetCountBefore: number;
    targetCountAfter: number;
    upserted: number;
    modified: number;
    matched: number;
    errors: Array<{ id: any, error: string }>;
}

const migrateCollection = async (
    sourceConn: mongoose.Connection,
    targetConn: mongoose.Connection,
    collectionName: string,
): Promise<CollectionSummary> => {
    const sourceCol = sourceConn.collection(collectionName);
    const targetCol = targetConn.collection(collectionName);

    const sourceCount = await sourceCol.countDocuments();
    const targetCountBefore = await targetCol.countDocuments();

    console.log(`\n[${collectionName}] source=${sourceCount} target(before)=${targetCountBefore}`);

    const summary: CollectionSummary = {
        collection: collectionName,
        sourceCount,
        targetCountBefore,
        targetCountAfter: 0,
        upserted: 0,
        modified: 0,
        matched: 0,
        errors: [],
    };

    if (sourceCount === 0) {
        summary.targetCountAfter = await targetCol.countDocuments();
        return summary;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let processed = 0;

    const flush = async () => {
        if (batch.length === 0) return;
        const ops = batch.map((doc) => ({
            replaceOne: {
                filter: { _id: doc._id },
                replacement: doc,
                upsert: true,
            },
        }));
        try {
            const res = await targetCol.bulkWrite(ops, { ordered: false });
            summary.upserted += res.upsertedCount || 0;
            summary.modified += res.modifiedCount || 0;
            summary.matched += res.matchedCount || 0;
        } catch (e: any) {
            console.error(`  [${collectionName}] bulkWrite error: ${e.message}`);
            const writeErrors = e?.writeErrors || [];
            for (const we of writeErrors) {
                const failedDoc = batch[we.index];
                summary.errors.push({ id: failedDoc?._id, error: we.errmsg || we.message });
            }
            if (writeErrors.length === 0) {
                summary.errors.push({ id: null, error: e.message });
            }
        }
        batch = [];
    };

    while (await cursor.hasNext()) {
        const doc = await cursor.next();
        batch.push(doc);
        if (batch.length >= BATCH_SIZE) {
            await flush();
            processed += BATCH_SIZE;
            console.log(`  [${collectionName}] processed ${processed}/${sourceCount}`);
        }
    }
    await flush();

    summary.targetCountAfter = await targetCol.countDocuments();
    console.log(`[${collectionName}] done. target(after)=${summary.targetCountAfter} upserted=${summary.upserted} modified=${summary.modified} matched=${summary.matched} errors=${summary.errors.length}`);

    return summary;
};

const main = async () => {
    console.log("Connecting to source (gym-api)...");
    const sourceConn = await mongoose.createConnection(SOURCE_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    } as any);
    console.log("Connected to source");

    console.log("Connecting to target (gym-api-dev)...");
    const targetConn = await mongoose.createConnection(TARGET_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    } as any);
    console.log("Connected to target");

    const summaries: CollectionSummary[] = [];

    for (const collection of COLLECTIONS) {
        const summary = await migrateCollection(sourceConn, targetConn, collection);
        summaries.push(summary);
    }

    console.log("\n--- Migration Summary ---");
    for (const s of summaries) {
        console.log(`${s.collection}: source=${s.sourceCount} target=${s.targetCountBefore}->${s.targetCountAfter} upserted=${s.upserted} modified=${s.modified} matched=${s.matched} errors=${s.errors.length}`);
    }

    fs.writeFileSync('./prodToDev-migration-summary.json', JSON.stringify(summaries, null, 2));

    await sourceConn.close();
    await targetConn.close();
    process.exit(0);
};

main().catch((e) => {
    console.error("Migration failed:", e);
    process.exit(1);
});
