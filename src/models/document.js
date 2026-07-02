const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({

    originalName: String,

    filename: String,

    localPath: String,

    fileType: String,

    fileSize: Number,

    processingStatus: {
        type: String,
        default: "UPLOADED"
    },

    chunkCount: {
        type: Number,
        default: 0
    },

    uploadedAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Document", documentSchema);