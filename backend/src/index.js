import express from 'express';
import cors from 'cors';
import ratelimit from 'express-rate-limit';
import { GoogleGenerativeAI } from '@google/generative-ai';
import 'dotenv/config';

const app = express();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.use(express.json());
app.use(cors());

const limiter = ratelimit({
    windowMs: 60000, 
    max: 10
});
app.use('/hint', limiter);

app.get('/health', (req, res) => res.json({ ok: true }));

app.post('/hint', async (req, res) =>{
    const{problem, userCode, hintLevel} = req.body;

    const HINTS = [
        'Give a vague conceptual nudge only.',
        'Name the algorithm category only',
        'Describe the approach in plain English without the code',
        'Give pseudocode only. No real syntax',
        'Walk through the solution step by step.',
    ];

    const prompt = ` You are a coding tutor helping a student on LeetCode.
    Problem: ${problem}
    Student code: ${userCode || 'none yet'}
    Hint level: ${hintLevel + 1} of 5
    Instruction: ${HINTS[hintLevel]}
    Never give a complete working solution.`;

    try {
        const model = genAI.getGenerativeModel({model: 'gemini-1.5-flash'});
        const result = await model.generateContentStream(prompt);

        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        for await (const chunk of result.stream) {
          res.write(chunk.text());
    }
    res.end();
    }catch (err){
    console.error(err);
    res.status(500).json({ error: 'Gemini request failed'});
  }
});
app.listen(3000, () => console.log('Backend running on http://localhost:3000'));