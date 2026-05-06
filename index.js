const express = require ("express");

const app = express();

app.use(express.json());

let students = [];

app.post("/students",(req,res)=>{
    const { id, name, marks } = req.body;

    if(!name){
        return res.status(400).json({
            message: "Name is required"
        });
    }

    if(marks<0){
        return res.status(400).json({
            message: "Marks cannot be negative"
        });
    }

    const student = {
        id,
        name,
        marks
    };

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        student
    });
});

app.get("/students",(req,res)=>{
    res.status(200).json(students);
});

app.put("/students/:id",(req,res)=>{
    const id = parseInt(req.params.id);
    const student = students.find(s=>s.id == id);

    if(!student){
        return res.status(404).json({
            message: "Student Not Found"
        });
    }

    const { name, marks }= req.body;

    if(!name){
        return res.status(400).json({
            message: "Name is required"
        });
    }
    if(marks<0) {
        return res.status(400).json({
            message: "Marks must be positive"
        });
    }

    student.name = name;
    student.marks = marks;

    res.status(200).json({
        message: "Student updated successfully",
        student
    });
});

app.delete("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});