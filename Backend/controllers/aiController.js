
const { openRouter, gemini, openai } = require('../config/ai');
const sanitizeHtml = require('sanitize-html');

const askOpenRouter = async (req, res) => {
    try {
        const { question } = req.body;

        if (typeof question !== 'string' || !question.trim()) {
            return res.status(400).json({
                success: false,
                message: "Enter The Question"
            });
        }

        const response = await openRouter.chat.completions.create({
            model: "nvidia/nemotron-3-ultra-550b-a55b:free",
            messages: [{
                role: "user",
                content: question
            }],
            max_tokens: 1000
        });

        const answer = sanitizeHtml(
            response.choices[0].message.content || "",
            {
                allowedTags: ['p', 'b', 'h1', 'h2', 'strong', 'table'],
                allowedAttributes: {}
            }
        );

        return res.status(200).json({
            success: true,
            message: "API Fetch Successful",
            answer: answer
        });

    } catch (err) {
        console.error("OpenRouter Error:", err);

        return res.status(500).json({
            success: false,
            message: "API Fetch Failed",
            error: err.message
        });
    }
};


const askGemini = async (req, res) => {
    try {
        const { question } = req.body;

        if (typeof question !== 'string' || !question.trim()) {
            return res.status(400).json({
                success: false,
                message: "Enter The Question"
            });
        }

        const response = await gemini.models.generateContent({
            model: "gemini-2.5-flash",
            contents: question
        });

        const answer = sanitizeHtml(response.text || "", {
            allowedTags: ['p', 'b', 'h1', 'h2', 'strong', 'table'],
            allowedAttributes: {}
        });

        return res.status(200).json({
            success: true,
            message: "API Fetch Successful",
            answer: answer
        });

    } catch (err) {
        console.error("Gemini Error:", err);

        return res.status(err.status || 500).json({
            success: false,
            message: "API Fetch Failed",
            error: err.message
        });
    }
};


// const askOpenai = async (req, res) => {
//     try {
//         if (!openai) {
//             return res.status(503).json({
//                 success: false,
//                 message: "OpenAI API key is not configured"
//             });
//         }

//         const { question } = req.body;

//         if (typeof question !== 'string' || !question.trim()) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Enter The Question"
//             });
//         }

//         const response = await openai.responses.create({
//             model: "gpt-4o-mini",
//             input: question
//         });

//         const answer = sanitizeHtml(response.output_text || "", {
//             allowedTags: ['p', 'b', 'h1', 'h2', 'strong', 'table'],
//             allowedAttributes: {}
//         });

//         return res.status(200).json({
//             success: true,
//             message: "API Fetch Successful",
//             answer: answer
//         });

//     } catch (err) {
//         console.error("OpenAI Error:", err);

//         return res.status(500).json({
//             success: false,
//             message: "API Fetch Failed",
//             error: err.message
//         });
//     }
// };

module.exports = { askOpenRouter, askGemini };
//module.exports = { askOpenRouter, askGemini, askOpenai };
