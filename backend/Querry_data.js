// test on post man link for querry data : like this
//http://localhost:3000/api/product/YAHAN_PRODUCT_ID
//(http://localhost:3000/api/product/6b0aac55150a201e5f291430) 
// yaha id jo hum mongodb atlas sy ly skty hain jo khud banae thi jo file Product.js ki banae hain model k andar sy 

import 'dotenv/config'
import express from 'express';
import cors from 'cors';
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import mongoose from 'mongoose';
import connectionDB from './config/db.js';
import Student from './models/student.js';
import Product from './models/Product.js';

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
    await connectionDB()
    //get all product()
    const PORT = process.env.PORT  || 3000
    app.get('/api/product/:id',async(req,res)=>{
        try{
            
            // const product= await Product.findById(req.params.id)  // esy bi likh skty hain


            //1:- greater than
            // const product=await Product.find({
            //     price:{$gt: 1000}
            // })
            


            // 2:- greater or equal
            // const product=await Product.find({
            //     rating:{$gte:4},
            // })




            //3:- less than oor equal 
            // const product=await Product.find({
            //     price:{$lt:2000}
            // })
            // const product=await Product.find({
            //     price:{$lte:2000}
            // })




            // 4:- price range
            // const product= await Product.find({
            //     price:{
            //         $gte:1000,
            //         $lte:2200,
            //     },
            // })



            // 5:- not equal
            // const product= await Product.find({
            //     category:{$ne:'Accessories'}
            // })



            // 6:- EQUAL
            // const product= await Product.find({
            //     category:{
            //         $in: ['Accessories', 'Accessories']
            //     }
            // })



            // 7:- or condition
            // const product= await Product.find({
            //     $or:[
            //         {category:'Accessories'},{price: {$lt:2000}}
            //     ]
            // })



            // 8:- and operator
            // const product= await Product.find({
            //     $and:[
            //         {inStock:true},{rating: {$gte:3}}
            //     ]
            // })


            // 9: sort ascending
            // const product= await Product.find({}).sort({price:1})



            // 10:- descending
            // const product= await Product.find({}).sort({price:-1})


            // 11:-- newest product first
            // const product= await Product.find({}).sort({createdAt: -1})


            // 12:- limit result
            // const product= await Product.find({}).limit(3)



            // 13:-  three cheapest products
            // const product= await Product.find({}).sort({price:1}).limit(3)


            // 14:- projection with select()
            // const product=await Product.find({}).select('name price')
            // const product=await Product.find({}).select('name price -_id') //remove id


            // 15:- exclude a field
            const product=await Product.find({}).select('-__v')
            
            if(product.length==0){
                return  res.status(404).json({message:'product not found'})
            }
            res.json(product)
        }catch(error){
            res.status(500).json({message:error.message})
        }
    })



    
   app.listen(PORT,()=>{
    console.log(`server run on port http://localhost:${PORT}`)
})
   
}
run()





app.get('/',(req,res)=>{
    res.send('secure express App')
})
