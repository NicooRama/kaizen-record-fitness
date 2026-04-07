import {connectToMongo} from "../core/mongo";
import {ExerciseModel} from "../exercise/exercise.model";
import fs from "fs";

const main = async () => {
    await connectToMongo();

    const exercises = await ExerciseModel.find().lean();
    console.log(`Found [${exercises.length}] exercises`);

    const cleaned: any[] = [];
    const skipped: any[] = [];

    for (const exercise of exercises) {
        if (!exercise.images || exercise.images.length === 0) continue;

        const validImages = exercise.images.filter((img: any) =>
            !(img.storedUrl && img.storedUrl.startsWith("https://kaizenrecord.com"))
        );

        if (validImages.length === exercise.images.length) {
            continue;
        }

        const removed = exercise.images.length - validImages.length;
        console.log(`Cleaning [${exercise.name}]: removing ${removed} inconsistent image(s)`);

        try {
            await ExerciseModel.updateOne({_id: exercise._id}, {$set: {images: validImages}});
            cleaned.push({id: exercise._id, name: exercise.name, removed, remaining: validImages.length});
        } catch (e: any) {
            console.error(`Error cleaning [${exercise.name}]: ${e.message}`);
            skipped.push({id: exercise._id, name: exercise.name, error: e.message});
        }
    }

    console.log("\n--- Cleanup Summary ---");
    console.log(`Cleaned: ${cleaned.length}`);
    console.log(`Errors: ${skipped.length}`);

    fs.writeFileSync('./cleaner-cleaned.json', JSON.stringify(cleaned, null, 2));
    fs.writeFileSync('./cleaner-errors.json', JSON.stringify(skipped, null, 2));

    process.exit(0);
};

main().catch(e => {
    console.error("Cleanup failed:", e);
    process.exit(1);
});
