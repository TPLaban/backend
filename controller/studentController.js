// Backend: req and res
// json file format. are usually stored in an array/
// CRUD means: creating, reading, updating or deleting
// logic to retrieve students from the database
// req stand for Request and res for response.


// export function getStudents(req, res) {
//     const students = [
//         { id: 115, name: 'Michael Obi', age: 20, faculty: 'Architecture', country: 'Nigeria'},
//         { id: 116, name: 'Jones Mary', age: 25, faculty: 'Arts', country: 'Ghana'}, 
//         { id: 127, name: 'John Paul', age: 26, faculty: 'Engineering', country: 'Senegal'}, 
//         { id: 138, name: 'Jane Janet', age: 20, faculty: 'Life Sciences', country: 'Togo'},
//         { id: 149, name: 'James James', age: 25, faculty: 'Social Sciences', country: 'Cameroon'},
//         { id: 250, name: 'Peter Paul', age: 26, faculty: 'Engineering', country: 'Equatorial Guinea'},
//         { id: 255, name: 'Peter Smith', age: 20, faculty: 'Engineering', country: 'Togo'},
//     ];

//     const {id, name, age, faulty, country} = req.query;

//     let result = students;

//     if (id) {
//         result = result.filter(item => item.id === Number(id));
//     }

//     if (name) {
//         result = result.filter(item => item.name.toLowerCase() === name.toLowerCase());
//     }

//     if (age) {
//         result = result.filter(item => item.age === Number(age));
//     }

//     if (faulty) {
//         result = result.filter(item => item.faculty === (faulty));
//     }
//      if (country) {
//         result = result.filter(item => item.country === (country));
//     }

//     res.json(result);
// }

import { Student } from '../model/students.js';

// creating new student data
export const createStudent = async (req, res) => {
    try {
        const { name, email, age, grade } = req.body;
        const student = await Student.create({
            name, 
            email, 
            age, 
            grade });

            console.log("student create:", student);
            res.status(201)
            .json({
                message: "Student created successfully",
                student
            });
        } catch (error) {
            res.status(500).json({message: error.message});
        }
    };
    

    // 
    export const getStudents = async (req, res) => {
        try {
            const students = await Student.find();
            res.status(200)
            .json({
                message: "Students fetched successfully",
                students
            });
        } catch (error) {
            res.status(500).json({message: error.message});
        }  
    };



// deleting student data
    export const deleteStudent = async (req, res) => {
        const { id } = req.body;
        try {
            const student = await Student.findByIdAndDelete(id);
            if (!student) {
                return res.status(404).json({ message: "Student not found" });
            }
            res.status(200).json({ message: "Student deleted successfully" , 
                student});
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };


// updating student data
    export const updateStudent = async (req, res) => {
        const { id, name, email, age, grade } = req.body;

        try { const student = await Student.findByIdAndUpdate(id, { name, email, age, grade }, { new: true });
            if (!student) {
                return res.status(404).json({ message: "Student not found" });
            }

            res.status(200).json({ 
                message: "Student updated successfully", 
                student 
            });
        } catch (error) {
            res.status(500).json({ message: error.message });
         }
        };