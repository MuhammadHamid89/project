// middle ware  install : (npm install helmet cors express-rate-limit)
// my mongo db username and password: username (ah3001674_db_user) password : (VyThtLKmxrop4ZUt)
// mongodb+srv://ah3001674_db_user:<db_password>@cluster0.afzf4zn.mongodb.net/
// .env my user my username or colon sy agy ppasword paste kr dena hain jo oper likha hain
// website is mongoDB atlas
//ah3001674_db_user  c1P9t03sBtEzCMAI
//mongodb+srv://<db_username>:<db_password>@cluster0.pu5r8sp.mongodb.net/

import 'dotenv/config'
import express from 'express';
import cors from 'cors';
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import mongoose from 'mongoose';
import connectionDB from './config/db.js';
import Student from './models/student.js';

const app=express()


app.use(helmet())

app.use(
    cors({
        origin : 'http://localhost:5173'
    })
);


const limiter=rateLimit({
    windowMs: 15* 60 *1000,
    max:100,
    message:'to many request try again',
})
app.use(limiter)

app.use(express.json())




const run =async() =>{
    try{
        
        await connectionDB()
        //schema=blueprint/ straucture
        //models= tools used to work with database
        // const student=new Student({
        //     name:'ali',
        //     email: 'ali@example.com',
        //     age:20,
        //     skills:['html','css','javascript'],
        // })
        // await student.save()
        // console.log('student save')
        // console.log(student)

        //1: - create use
    //     const createStudent=async()=>{
    //     const student1=await Student.create({
    //         name:'ali',
    //         email:'ali@example.com',
    //         age:21,
    //         course:'programming',
    //     })
    //     console.log('\ncreated student 1 :')
    //     console.log(student1)
    // }
    //     await createStudent()


    // // 2:- find array return get method 
    // const findAllStudent=async ()=>{
    //     const allstudents=await Student.find()
    //     console.log('\nall studentts:')
    //     console.log(allstudents)
    //     return allstudents
    // }
    // await findAllStudent()


    //3:- use in filter get all method
    // const findStudentwithFilter=async() =>{
    //     const mernStudent=await Student.find({
    //         course:'mern stack',
    //     })
    //     const adultStudent=await Student.find({
    //         age : {$gte: 20}
    //     })
    //     console.log('\nall student with filter')
    //     console.log(mernStudent)
    //     return mernStudent
    // }
    // await findStudentwithFilter()



    //find student by id
    // const findStudentById=async({id}) =>{
    //     const findStudentById = await Student.find({
    //         _id:id,
    //     })
    //     if(findStudentById.length==0){ //conditional rendering for catch error
    //         return console.log('student no found')
    //     }
    //     console.log('\n all student with id:')
    //     console.log(findStudentById)
    //     return findStudentById
    // }
    // await findStudentById({id:'6b0aac55150a201e5f291430'})


    // 5:- update student by id
    const updateStudentbyId=async({id})=>{
        const updateStudent=await Student.findByIdAndUpdate({
            _id:id
        },
        {
            $set:{
                course:"mern stack",
            },
        },
        {
            new:true,
            runValidators:true,
        }
    )
    console.log('\n updated student id')
    console.log(updateStudent)
    }
    await updateStudentbyId({id:'6b0aac55150a201e5f291430'})

    //delete
    const deleteStudentById= async({id}) => {
        const deletestudent = await Student.findByIdAndDelete({_id:id})
        if(!deletestudent){
            console.log('\nstudent not found')
        }else{
            console.log('\n student has been deleted')
            console.log(deletestudent)
        }
    }
    await deleteStudentById({id:'6b0aac55150a201e5f291430'})
    } catch(error){
        console.log(error.message)
    } 
    finally {
        await mongoose.connection.close()
    }
}
run()
const PORT = process.env.PORT  || 3000




app.get('/',(req,res)=>{
    res.send('secure express App')
})
app.listen(PORT,()=>{
    console.log(`server run on port http://localhost:${PORT}`)
})