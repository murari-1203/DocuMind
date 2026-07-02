const createEmbedding = require("./embeddingService");
const { searchVectors } = require("./vectorService");
const generateAnswer = require("./llmService");

async function askQuestion(question) {

    // Generate query embedding
    const queryEmbedding =
        await createEmbedding(question);

    // Retrieve relevant chunks
    const results =
        await searchVectors(queryEmbedding);

    // Combine retrieved context
    const context =
        results
        .map(item => item.payload.text)
        .join("\n\n");

    // Build prompt
    const prompt = `
Context:

${context}

Question:

${question}

Answer using only the context above.
`;

    // Generate answer
    const answer =
        await generateAnswer(prompt);

    return {

        answer,

        sources: results.map(r => ({
            documentId: r.payload.documentId,
            fileName: r.payload.fileName
        }))

    };

}

module.exports = {

    askQuestion

};