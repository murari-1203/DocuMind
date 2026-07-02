const { askQuestion } =
require("../services/ragService");

exports.askQuestion = async(req, res, next) => {

    try {

        const { question } = req.body;

        if (!question) {

            return res.status(400).json({

                success: false,

                message: "Question is required"

            });

        }

        const result =
            await askQuestion(question);

        res.json({

            success: true,

            answer: result.answer,

            sources: result.sources

        });

    } catch (err) {

        next(err);

    }

};

exports.getHistory = (req, res) => {
    res.json({
        success: true,
        history: []
    });
};