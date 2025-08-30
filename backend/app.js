import express, { json } from 'express';
import cors from "cors"
import SendEmail from './sendmailer.js';
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(json());
const allowedOrigins = [
  "http://localhost:5173",   // frontend dev (Vite)
    // frontend production
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

// Example single API endpoint
app.post('/sendmsg', async(req, res) => {

    try {
        const {email,subject,msg} = req.body
        console.log("sl")
        await SendEmail(email,subject,msg);
        res.json({ message: 'Message sent!' });
    } catch (error) {
        res.json({msg:error})
    }
  
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
