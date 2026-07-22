import mongoose from 'mongoose';
import validator from 'validator';

const transactionSchema = new mongoose.Schema({
        amount: {
        type: Number,
        required: [true, 'transaction amount is required']
    },
    category: {
        type: String,
        required: [true, 'transaction category is required'],
            enum: {
            values: ["Income", "Expense"],
            message: ['Category must either be Income or Expense']
        },
    },
    description: {
        type: String,
        required: [true, 'Transaction description is required']
    },

    createdAt:{
        type: Date,
        default: Date.now,
    },
});

export const Transaction = mongoose.model ('Transaction', transactionSchema);
