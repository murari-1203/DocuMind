require("dotenv").config();

const client = require("./src/config/qdrant");

async function deleteCollection() {
    try {
        await client.deleteCollection("knowledge-base");
        console.log("✅ Collection deleted successfully");
    } catch (err) {
        console.error(err);
    }
}

deleteCollection();