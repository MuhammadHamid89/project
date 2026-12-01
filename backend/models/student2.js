import mongoose from "mongoose";
const studentSchema=new mongoose.Schema({
    name:String,
    age:Number,
    city:String,
    skills:[String],
    courses:[
        {
            name:String,
            marks:Number
        }
    ]
})

const Students=mongoose.model('Students',studentSchema)
export default Students