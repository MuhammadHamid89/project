import 'dotenv/config'
import express from 'express';
import connectionDB from './config/db.js';
import User from './models/User.js';
import mongoose from 'mongoose';


const app = express()

const PORT = process.env.PORT || 3000

const createUsers = async () => {
    await User.deleteMany({}) // 

    const user1 = new User({
        name: 'ali',
        email: 'ALI@EXAMPLE.COM',
        isActive: true,
    })

    const user2 = new User({
        name: 'ahmad',
        email: 'ahmad@example.com',
        isActive: false
    })
    // pre (save) and post (save) will run for these save calls
    await user1.save()
    await user2.save()
} 

const ShowActiveUser = async () => {
    // pre('find') automatically adds : isActive:true
    const users = await User.find({})
    console.log('\nusers return by find():')
    console.log(users)
}

const start = async () => {
   try {
    //await create user
    await ShowActiveUser()
   } catch (error) {
    console.log('error', error.message)
   }
}

async function run() {
    await connectionDB()
    await createUsers()
    await ShowActiveUser()
    await start()
    app.listen(PORT, () => {
        console.log(`server run on http://localhost:${PORT}`)
    })
}

run()