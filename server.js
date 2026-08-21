import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import logger from './middleware/logger.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static(path.join(__dirname, 'public')));

app.use(logger);
app.use(express.json());

app.get('/', (req, res) => {
    res.send("My Week 2 API!")
});

app.post('/user', (req, res) =>{
    const { name, email } = req.body;
    if(!name || !email) {
        return res.status(400).json({
             error: "Name and email are required",
             message: "Please provide both name and email in the request body"
            }
        );
    }
    res.status(201).json({
         message: `User ${name} with email ${email} created successfully` 
        }
    );
});

app.get('/user/:id', (req, res) => {
    const { id } = req.params;
    res.send(`Getting user with ID: ${id}`);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});