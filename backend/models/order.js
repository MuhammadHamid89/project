//embedded document
import mongoose from "mongoose"
const orderSchema=new mongoose.Schema({
    customerName:{
        type:String,
        required:true,
    },
    //embedded document save additional information like city etc
    shippingAddress:{
        city:String,
        area:String,
        postalCode:String,
    },
})
const Order=mongoose.model('Order',orderSchema)
export default Order