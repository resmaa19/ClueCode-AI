import express from 'express';
import cors from 'cors';
import ratelimit from 'express-rate-limit';
import Groq from 'groq-sdk';
import 'dotenv/config';

const app = express();
const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.use(express.json());
app.use(cors());

const limiter = ratelimit({
  windowMs: 60 * 1000,
  max: 10,
});

app.use('/hint', limiter);

app.get('/health', (req, res) => res.json({ ok: true }));

app.post('/hint', async (req, res) => {
    const { problem, userCode, hintLevel } = req.body;

    const HINTS = [
        'Give a vague conceptual nudge only.',
        'Name the algorithm category only',
        'Describe the approach in plain English without the code',
        'Give pseudocode only. No real syntax',
        'Walk through the solution step by step.',
    ];

    const prompt = `You are a coding tutor helping a student on LeetCode.
    Problem: ${problem}
    Student code: ${userCode || 'none yet'}
    Hint level: ${hintLevel + 1} of 5
    Instruction: ${HINTS[hintLevel]}
    Never give a complete working solution.`;

    try {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');

        const stream = await client.chat.completions.create({
            model: 'llama-3.3-70b-versatile',
            messages: [{ role: 'user', content: prompt }],
            stream: true,
        });

        for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta?.content || '';
            res.write(text);
        }

        res.end();
    } catch (err) {
        console.error(err);
        if (err.status === 429) {
            res.status(429).json({
                error: 'Rate limit exceeded',
                message: 'Please wait a moment and try again.'
            });
        } else {
            res.status(500).json({ error: 'Request failed' });
        }
    }
});

app.listen(3000, () => console.log('Backend running on http://localhost:3000'));

