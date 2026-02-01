import mongoose from 'mongoose';
import { required } from 'zod/v4/core/util.cjs';

const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim:true
        
    },
    specialization:
    {
        type: String,
        required:true
    },
    experience:
    {
        type: Number,
        required: true,
        min:0
    },
    isAvailable:
    {
        type: Boolean,
        default:true
        
    }
},
    { timestamps: true }
)

export const Doctor = mongoose.model('Doctor', doctorSchema);