import mongoose from 'mongoose';
import validator from 'validator';

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: [true, 'Email already exists'],
        validate: [validator.isEmail, 'Please provide a valid email']
    },
    grade: {
           type: Number,
           required: [true, 'Grade is required'],
           enum:  [1, 2, 3, 4, 5, 6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26],
            
    },
    age: {
        type: Number,
        required: [true, 'Age is required'],
       range: [17, 60]
    },
    createdAt:{
        type: Date,
        default: Date.now,
    },
});

export const Student = mongoose.model ('Student', studentSchema);

