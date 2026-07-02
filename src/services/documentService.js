const Document = require("../models/Document");
const extractText = require("../utils/extractText");

const processDocument = async(file) => {

    const text = await extractText(
        file.path,
        file.mimetype
    );

    const document = await Document.create({

        originalName: file.originalname,

        filename: file.filename,

        localPath: file.path,

        fileType: file.mimetype,

        fileSize: file.size

    });

    return {
        document,
        text
    };
};

module.exports = {
    processDocument
};