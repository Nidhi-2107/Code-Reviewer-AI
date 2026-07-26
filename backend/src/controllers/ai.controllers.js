import aiService from '../services/ai.service.js'
export const getResponse = async (req, res) => {
    try {
        const code = req.body.code;

        if (!code) {
            return res.status(400).send("Code is required");
        }

        const response = await aiService(code);

        res.send(response);

    } catch (err) {
        console.error(err);
        console.error(err.cause);

        res.status(500).json({
            message: err.message,
            cause: err.cause
        });
    }
};