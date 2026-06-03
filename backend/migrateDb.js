const mongoose = require('mongoose');

async function migrate() {
    const oldUri = process.env.OLD_MONGO_URI;
    const newUri = process.env.NEW_MONGO_URI;

    if (!oldUri || !newUri) {
        console.error("Please provide both OLD_MONGO_URI and NEW_MONGO_URI in your environment variables.");
        process.exit(1);
    }

    try {
        console.log("Connecting to old database...");
        const oldConn = await mongoose.createConnection(oldUri).asPromise();
        console.log("Connected to old db:", oldConn.name);

        console.log("Connecting to new database...");
        const newConn = await mongoose.createConnection(newUri).asPromise();
        console.log("Connected to new db:", newConn.name);

        // Get collections from old
        const collections = await oldConn.db.listCollections().toArray();
        console.log(`Found ${collections.length} collections.`);

        for (const collInfo of collections) {
            const collName = collInfo.name;
            console.log(`Migrating collection: ${collName}`);

            const oldCollection = oldConn.db.collection(collName);
            const newCollection = newConn.db.collection(collName);

            const documents = await oldCollection.find({}).toArray();
            console.log(`  Found ${documents.length} documents.`);

            if (documents.length > 0) {
                // Clear existing docs in the new collection to avoid duplicate key errors
                await newCollection.deleteMany({});
                
                try {
                    await newCollection.insertMany(documents);
                    console.log(`  Successfully inserted ${documents.length} documents into ${collName}.`);
                } catch (err) {
                    console.error(`  Error inserting documents into ${collName}:`, err.message);
                }
            } else {
                 console.log(`  No documents to migrate for ${collName}.`);
            }
        }

        console.log("Migration complete.");
        await oldConn.close();
        await newConn.close();
        process.exit(0);
    } catch (err) {
        console.error("Migration failed:", err);
        process.exit(1);
    }
}

migrate();
