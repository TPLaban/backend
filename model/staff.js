import mongoose from "mongoose";
import validator from "validator";

const staffSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        validate: [validator.isEmail, 'Please enter a valid email']
    },
    salary: {
        type: Number,
        required: [true, 'Salary is required'],
    },
    age: {
        type: Number,
        required: [true, 'Age is required'],
        min: [18, 'Age must be at least 18'],
        max: [65, 'Age must be at most 65']
    },
    state: {
        type: String,
        required: [true, 'State is required']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
    });

    export const Staff = mongoose.model('Staff', staffSchema);
    