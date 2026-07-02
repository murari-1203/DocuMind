const fs = require("fs");
const pdf = require("pdf-parse");
const mammoth = require("mammoth");

const extractText = async(path, mimeType) => {

    if (mimeType === "application/pdf") {

        const buffer = fs.readFileSync(path);

        const data = await pdf(buffer);

        return data.text;
    }

    if (
        mimeType ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {

        const result =
            await mammoth.extractRawText({
                path
            });

        return result.value;
    }

    return fs.readFileSync(path, "utf8");
};

module.exports = extractText;