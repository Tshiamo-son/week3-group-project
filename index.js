require('dotenv').config();
const express = require('express');
const app = express();

//Middleware to parse JSON bodies
app.use(express.json());

let students = [
  {id: 1, name: "Alice Jones", class: "A"},
  {id: 2, name: "Bob Smith", class: "B"}
];

//READ - Get all students
app.get('/students', (req, res) => {
    res.json(students);
});

//Get one student by ID
app.get('/students/:id', (req, res) => {
    const student = students.find( s => s.id === parseInt(req.params.id));

    if (!student) {
        return res.status(404).send('Student not found')
    };
    res.json(student);
}); 

//POST new student - create
app.post('/students', (req, res) => {
    const newStudent = {id: students.length + 1, name: req.body.name, class: req.body.class};

    students.push(newStudent);
    res.status(201).json(newStudent);
});

//PATCH Update student data
app.put('/students/:id', (req, res) => {
    const student = students.find( s => s.id === parseInt(req.params.id));
    
    if (!student) {
        return res.status(404).send('Student not found')
    };
    student.name = req.body.name || student.name;
    student.class = req.body.class || student.class;
    res.json(student);
});

// DELETE student data
app.delete('/students/:id', (req, res) => {
    const index = students.findIndex( s => s,id === parseInt(req.params.id));

    if (index === -1) { 
        return res.status(404).send('Student not found')
    };
    const deletedStudent = students.splice(index, 1);
    res.json(deletedStudent);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));