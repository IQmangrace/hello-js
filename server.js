import express from 'express';
import dotenv from 'dotenv';
import logger from './middleware/logger.js';

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

const studentRecordData = [
    {
        id: 1,
        name: "Ada Loverance",
        email: "ada@email.com",
        age: 20,
        course: "Computer Science"
    },
    {
        id: 2,
        name: "John Doe",
        email: "john@email.com",
        age: 23,
        course: "Computer Engineering"
    }
]
app.use(logger);
app.use(express.json());

// GET request to fetch all students

app.get('/students', (req, res) => {
    res.status(200).json(studentRecordData);
})
// POST request to add a new student
app.post('/students', (req, res) => {
    const newStudent = {id: studentRecordData.length + 1, ...req.body};
    studentRecordData.push(newStudent);
    res.status(201).json(newStudent);
})
// GET request to fetch a specific student by ID
app.get('/students/:id', (req, res)=>{
    const studentId = parseInt(req.params.id);
    const student = studentRecordData.find(s => s.id === studentId);
    if(!student){
        res.status(404).json({message: "Student not found"});
    } else {
        res.status(200).json(student);
    }
})

app.put('/students/:id', (req, res)=>{
    const studentId = parseInt(req.params.id);
    const studentIndex = studentRecordData.findIndex(s => s.id === studentId);
    if(studentIndex === -1){
        res.status(404).json({message: "Student not found"});
    } else {
        studentRecordData[studentIndex] = {...studentRecordData[studentIndex], ...req.body};
        res.status(200).json(studentRecordData[studentIndex]);
    }
});
app.patch('/students/:id',(req, res)=>{
    const studentId = parseInt(req.body)
    const studentIndex = studentRecordData.findIndex(s=>s.id===studentId)
    if(!studentIndex){
        res.status(404).json({message: "Student not found"})
    } else {
        Object.assign(studentRecordData, req.body)
        res.status(200).json(studentRecordData)
    }
})
app.delete('/students/:id', (req, res)=>{
    const studentId = parseInt(req.params.id);
    const studentIndex = studentRecordData.findIndex(s => s.id === studentId);
    if(studentIndex === -1){
        res.status(404).json({message: "Student not found"});
    } else {
        studentRecordData.splice(studentIndex, 1);
        res.status(200).json({message: "Student deleted successfully"});
    }
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});