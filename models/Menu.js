import mongoose from 'mongoose';

const menuSchema = new mongoose.Schema({
    meal: {type: String, required: true, unique: true},
    items:{type: [String], required: true,}
})

export default mongoose.model("Menu", menuSchema)