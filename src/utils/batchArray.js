function batchArray(array, batchSize = 20) {

    const batches = [];

    for (let i = 0; i < array.length; i += batchSize) {
        batches.push(array.slice(i, i + batchSize));
    }

    return batches;
}

module.exports = batchArray;