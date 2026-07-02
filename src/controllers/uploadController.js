const crypto = require("crypto");

const { processDocument } = require("../services/documentService");
const chunkText = require("../utils/chunkText");
const batchArray = require("../utils/batchArray");

const createEmbedding = require("../services/embeddingService");
const { storeVector } = require("../services/vectorService");

exports.uploadDocument = async(req, res, next) => {

    try {

        const { document, text } =
        await processDocument(req.file);

        const chunks = chunkText(text);

        const chunkBatches = batchArray(chunks, 20);

        let totalChunks = 0;

        for (const batch of chunkBatches) {

            // Generate embeddings for this batch
            const embeddings = await Promise.all(

                batch.map(chunk =>
                    createEmbedding(chunk)
                )

            );

            // Build Qdrant points
            const points = batch.map((chunk, index) => ({

                id: crypto.randomUUID(),

                vector: embeddings[index],

                payload: {

                    text: chunk,

                    documentId: document._id.toString(),

                    fileName: document.originalName

                }

            }));

            // Bulk insert
            await storeVector(points);

            totalChunks += batch.length;

            console.log(
                `Indexed ${totalChunks}/${chunks.length} chunks`
            );
        }

        document.chunkCount = chunks.length;
        document.processingStatus = "PROCESSED";

        await document.save();

        res.status(201).json({

            success: true,

            documentId: document._id,

            chunks: chunks.length,

            characters: text.length

        });

    } catch (err) {

        next(err);

    }

};