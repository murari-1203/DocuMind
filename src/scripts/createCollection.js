require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");
const client = require("../config/qdrant");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

async function createCollection() {

    const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: "Hello World"
    });

    const dimension = response.embeddings[0].values.length;

    console.log("Embedding Dimension:", dimension);

    await client.createCollection("knowledge-base", {
        vectors: {
            size: dimension,
            distance: "Cosine"
        }
    });

    console.log("Collection Created");
}

module.exports = createCollection;