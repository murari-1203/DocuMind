const client = require("../config/qdrant");

async function storeVector(points) {

    await client.upsert(

        "knowledge-base",

        {

            wait: true,

            points

        }

    );

}

async function searchVectors(queryEmbedding, limit = 5) {

    const results = await client.query("knowledge-base", {

        query: queryEmbedding,

        limit,

        with_payload: true

    });

    return results.points;

}

module.exports = {

    storeVector,

    searchVectors

};