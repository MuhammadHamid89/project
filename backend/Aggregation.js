import 'dotenv/config'
import express from 'express';
import connectionDB from './config/db.js';
import Student from './models/student.js'
import mongoose from 'mongoose';




const app = express()

const PORT = process.env.PORT || 3000


async function run() {
    try{
    await connectionDB()

    const addSampleStudent=async()=>{
        await Student.deleteMany({})
        await Student.insertMany([
            {name:'ali', city:'Lahore', course:'Mern', marks:90},
            {name:'ahmad', city:'karachi', course:'Mern', marks:70},
            {name:'akash', city:'multan', course:'Mern', marks:60},
            {name:'naveed', city:'islamabd', course:'Python', marks:80},
            {name:'feroz', city:'gujrawla', course:'Mern', marks:50},
        ])

        console.log('sample student data added')
    }

    // await addSampleStudent() // function call


    
    //match function
    const matchSample=async()=>{
        const result=await Student.aggregate([
            {$match : {city: 'Lahore'}}
        ])
        console.log('\n matcch result: ')
        console.log(result)
    }
    // await matchSample() // call function


    // Group function
    const groupSample=async()=>{
        const Result=await Student.aggregate([
            {
                $group:{
                    _id:'$city',
                    averageMarks:{$avg:'$marks'},
                    totalStudent:{$sum:1}
                }
            }
        ])
        console.log('\ngroup result')
        console.log(Result)
    }
    // await groupSample()




    //match+group+project
    const completePipline=async()=>{
        const completeResult= await Student.aggregate([
            {$match : {course: 'Mern'}},
            {
                $group:{
                    _id:'$city',
                    averageMarks: {$avg : '$marks'},
                    totalStudents: {$sum:1},
                }
            },
            {
                $project:{
                    _id:0,
                    city:'$_id',
                    averageMarks:1,
                    totalStudents:1,
                }
            }
        ])
        console.log('\ncomplete pipline result:')
        console.log(completeResult)
    }
    await completePipline() //call function
    app.listen(PORT, () => {
        console.log(`server run on http://localhost:${PORT}`)
    })
    } catch(error){
        console.error(error)
    }finally{
        await mongoose.disconnect()
    }
}

run()