
// import 'dotenv/config'
// import express from 'express';
// import connectionDB from './config/db.js';
// import Order from './models/order.js';

// const app=express()



// const PORT= process.env.PORT
// async function run(){
//     await connectionDB()
    
//     const createOrder=async()=>{
//         const order=await Order.create({
//             customerName:'waleed',
//             shippingAddress:{
//                 city:'lahore',
//                 area:'johar town',
//                 postalCode:'7777',
//             },
//         })
//         console.log(order)
//     }
//     await createOrder()
//     app.listen(PORT,()=>{
//         console.log(`server run on http://localhost:${PORT}`)
//     })
// }
// run()
//------------------------------------------------------------------------------------------------


//Reference data relationship

import 'dotenv/config'
import express from 'express';
import connectionDB from './config/db.js';
import User from './models/User.js';
import Post from './models/Post.js';

const app = express()

const PORT = process.env.PORT || 3000

async function run() {
    await connectionDB()

    const createPost = async () => {
        // create a user
        const user = await User.create({
            name: 'ali',
            email: 'ali@example.com',
        })

        // create a post and store the user id
        await Post.create({
            title: 'learning mongodb relationship',
            author: user._id
        })

        // get post with complete author information
        const post = await Post.findOne({
            title: 'learning mongodb relationship'
        }).populate('author').populate('author','name')

        console.log(post)
    }

    await createPost()

    app.listen(PORT, () => {
        console.log(`server run on http://localhost:${PORT}`)
    })
}

run()