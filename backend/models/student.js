// import mongoose from "mongoose"
// const studentScheme=new mongoose.Schema({
//     name:String,
//     age:Number,
//     isActive:Boolean,
//     joinedAt:Date,
//     skills:[String]
// })

// esy bi likh skty hian
// import mongoose from "mongoose"

// const studentSchema = new mongoose.Schema({
//     name: {
//         type: String,
//         required: true,
//     },
//     age: {
//         type: Number,
//         min: 18,
//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true,
//     },
//     course: {
//         type: String,
//         default: 'mern stack',
//     },
//     isActive: {
//        type: Boolean,
//        default: true
//     },
//     skills: [String]
// }, {
//     timestamps: true, // Yeh yahan schema options mein aayega (bracket ke bahar)
// });

// const Student = mongoose.model('Student', studentSchema);
// export default Student;
//------------------------------------------------------------------------------------------

// //validation use student schema

// import mongoose from "mongoose";

// const studentSchema = new mongoose.Schema({
//     name: {
//         type: String,
//         required: [true, "Name is required"],
//         trim: true,
//         minlength: [3, "Name must be at least 3 characters long"],
//         maxlength: [50, "Name cannot exceed 50 characters"]
//     },
//     age: {
//         type: Number,
//         required: [true, "Age is required"],
//         min: [18, "Age must be at least 18"],
//         max: [60, "Age cannot exceed 60"]
//     },
//     email: {
//         type: String,
//         required: [true, "Email is required"],
//         unique: true,
//         trim: true,
//         lowercase: true,
//         minlength: [5, "Email must be at least 5 characters long"],
//         maxlength: [100, "Email cannot exceed 100 characters"],
//         match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"]
//     },
//     course: {
//         type: String,
//         required: [true, "Course is required"],
//         trim: true,
//         lowercase: true,
//         minlength: [2, "Course name must be at least 2 characters long"],
//         maxlength: [50, "Course name cannot exceed 50 characters"],
//         enum: {
//             values: ["mern stack", "data analytics", "sqa", "ai/ml", "laravel"],
//             message: "{VALUE} is not a supported course"
//         },
//         default: "mern stack"
//     },
//     // score: {
//     //     type: Number,
//     //     min: [0, "Score cannot be less than 0"],
//     //     max: [100, "Score cannot exceed 100"],
//     //     default: 0
//     // },

//     //custome type validation
//     score:{
//         type:Number,
//         min:[0,'score cannot less than 0'],
//         max:[100,'score cannot greater than 100'],
//         validate:{
//             validator:function(value){
//                 if(value === undefined || value === null) return true;
//                 return value % 5 === 0
//             },
//             message : 'score must be in step of 5'
//         },
//     },

//     status: {
//         type: String,
//         trim: true,
//         lowercase: true,
//         enum: {
//             values: ["enrolled", "in-progress", "completed", "dropped"],
//             message: "{VALUE} is not a valid status"
//         },
//         default: "enrolled"
//     },
//     isActive: {
//         type: Boolean,
//         default: true
//     },
//     skills: {
//         type: [String],
//         default: []
//     }
// }, {
//     timestamps: true
// });

// const Student = mongoose.model("Student", studentSchema);
// export default Student;


//-----------------------------------------------------------------------------------------------

// Aggregation schema 
import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Nam is required'],
      trim: true,
    },
    city: {
      type: String,
      trim: true,
    },
    course: {
      type: String,
      required: [true, 'Course is required'],
      enum: {
        values: ['Mern', 'Python'],
        message: '{VALUE} is not a supported course',
      },
    },
    marks: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  { timestamps: true }
);

const Student = mongoose.model('Student', studentSchema);

export default Student;