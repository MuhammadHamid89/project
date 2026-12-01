//reference data relationship
import mongoose from "mongoose";
//post schema
const postSchema=new mongoose.Schema({
    title:String,
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
})
const Post=mongoose.model('Post',postSchema)
export default Post