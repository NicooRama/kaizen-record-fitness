import mongoose from "mongoose";
import {connectToMongo} from "../core/mongo";
import {ExerciseModel} from "../exercise/exercise.model";
import {storageService} from "../shared/storage.service";
import fs from "fs";

const OLD_MONGO_URI = "mongodb+srv://consus:2idqGx4cVaWdR7J@cluster0.fu8yf.mongodb.net/gym?authSource=admin&retryWrites=true&w=majority";

const main = async () => {
    // Connect to current DB
    await connectToMongo();

    // Connect to old DB as a separate connection
    const oldConnection = await mongoose.createConnection(OLD_MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    } as any);

    console.log("Connected to old DB");

    const oldExercisesCollection = oldConnection.collection("exercises");
    const oldExercises = await oldExercisesCollection.find({}).toArray();

    console.log(`Found [${oldExercises.length}] exercises in old DB`);

    // Get current exercises
    const currentExercises = await ExerciseModel.find().lean();
    console.log(`Found [${currentExercises.length}] exercises in current DB`);

    // Build a map of current exercises by lowercase name
    const currentExercisesByName = new Map<string, any[]>();
    for (const exercise of currentExercises) {
        const key = exercise.name?.toLowerCase().trim();
        if (!key) continue;
        if (!currentExercisesByName.has(key)) {
            currentExercisesByName.set(key, []);
        }
        currentExercisesByName.get(key)!.push(exercise);
    }

    const success: any[] = [];
    const errors: any[] = [];
    const skipped: any[] = [];
    const notFound: any[] = [];

    for (const oldExercise of oldExercises) {
        const oldName = oldExercise.name?.toLowerCase().trim();
        if (!oldName) {
            skipped.push({id: oldExercise._id, reason: "no name"});
            continue;
        }

        const oldImages: Array<{order: number, content: string}> = oldExercise.images || [];
        if (oldImages.length === 0) {
            skipped.push({id: oldExercise._id, name: oldExercise.name, reason: "no images"});
            continue;
        }

        const matches = currentExercisesByName.get(oldName);
        if (!matches || matches.length === 0) {
            notFound.push({id: oldExercise._id, name: oldExercise.name});
            continue;
        }

        // Sort old images by order
        const sortedImages = [...oldImages].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

        for (const currentExercise of matches) {
            // Skip if current exercise already has images with storedUrl
            if (currentExercise.images?.length > 0 && currentExercise.images.every((img: any) => img.storedUrl)) {
                console.log(`Exercise [${currentExercise.name}] already has stored images, skipping...`);
                skipped.push({id: currentExercise._id, name: currentExercise.name, reason: "already has stored images"});
                continue;
            }

            console.log(`Migrating images for exercise [${currentExercise.name}] (${sortedImages.length} images)...`);

            const newImages: Array<{storedUrl: string}> = [];
            let hasError = false;

            for (let i = 0; i < sortedImages.length; i++) {
                const oldImage = sortedImages[i];
                if (!oldImage.content) continue;

                const imageId = currentExercise._id + '-' + i;

                try {
                    const response = await storageService.uploadExerciseImageByBase64(imageId, oldImage.content);
                    newImages.push({storedUrl: response.data.previewLink || response.data.link});
                    console.log(`  Uploaded image ${i + 1}/${sortedImages.length} for [${currentExercise.name}]`);
                } catch (e: any) {
                    console.error(`  Error uploading image ${i + 1} for [${currentExercise.name}]: ${e.message}`);
                    errors.push({id: currentExercise._id, name: currentExercise.name, imageIndex: i, error: e.message});
                    hasError = true;
                }
            }

            if (newImages.length > 0) {
                try {
                    await ExerciseModel.updateOne({_id: currentExercise._id}, {$set: {images: newImages}});
                    console.log(`  Updated exercise [${currentExercise.name}] with ${newImages.length} images`);
                    success.push({id: currentExercise._id, name: currentExercise.name, imagesCount: newImages.length});
                } catch (e: any) {
                    console.error(`  Error updating exercise [${currentExercise.name}]: ${e.message}`);
                    errors.push({id: currentExercise._id, name: currentExercise.name, error: e.message});
                }
            } else if (!hasError) {
                skipped.push({id: currentExercise._id, name: currentExercise.name, reason: "no valid image content"});
            }
        }
    }

    // Summary
    console.log("\n--- Migration Summary ---");
    console.log(`Success: ${success.length}`);
    console.log(`Errors: ${errors.length}`);
    console.log(`Skipped: ${skipped.length}`);
    console.log(`Not found in current DB: ${notFound.length}`);

    if (notFound.length > 0) {
        console.log("\nExercises not found in current DB:");
        notFound.forEach(e => console.log(`  - ${e.name}`));
    }

    fs.writeFileSync('./migration-success.json', JSON.stringify(success, null, 2));
    fs.writeFileSync('./migration-errors.json', JSON.stringify(errors, null, 2));
    fs.writeFileSync('./migration-skipped.json', JSON.stringify(skipped, null, 2));
    fs.writeFileSync('./migration-not-found.json', JSON.stringify(notFound, null, 2));

    await oldConnection.close();
    process.exit(0);
};

main().catch(e => {
    console.error("Migration failed:", e);
    process.exit(1);
});
