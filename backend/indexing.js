import 'dotenv/config'
import express from 'express';
import connectionDB from './config/db.js';
import User from './models/User.js';
import mongoose from 'mongoose';




const app = express()

const PORT = process.env.PORT || 3000


async function run() {
    try{
    await connectionDB()

    const deleteUsers=async()=>{
        const result=await User.deleteMany({})
        console.log('users delete')
        console.log(result)
    }
    // await deleteUsers() //call function for delete

    const innerUsers=async()=>{
        const users=[]
        for(let i=1; i<=10000; i++){
            users.push({
                name:`User ${i}`,
                email:`User${i}@gmail.com`,
                age:20+( i % 30),
            });
        }
        await User.insertMany(users)
        console.log('10,000 user inserted')
    }

    // await innerUsers() //call function for add

    const findUserByEmail=async()=>{
        const user=await User.findOne({
            email:'User9999@gmail.com'
        }).explain('executionStats')

        console.log('execution Stats:')
        console.log(user.executionStats)
    }

    // await findUserByEmail()  // call function find by email

    const showIndexes=async()=>{
        const indexes=await User.collection.indexes()
        console.log('indexes')
        console.log(indexes)
    }
    await showIndexes() //call function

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