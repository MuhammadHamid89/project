// // reference relationship data
// import mongoose from "mongoose";
// const userSchema=new mongoose.Schema({
//     name:String,
//     email:String,
// })
// const User=mongoose.model('User',userSchema)
// export default User

//--------------------------------------------------------------------------------------------------------

//validation mongoose middleware
import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        // unique:true,
    },
    role:{
        type:String,
        default:'student',
    },
    isActive:{
        type:Boolean,
        default:true,
    }
})
// mongoose hook and middle ware document middleware 
//runs before document.save()
userSchema.pre('save',function(){
    console.log('pre savehook is running')

    //'this' is  the documant
    this.email = this.email.toLowerCase()
})

//run after document.save() middle
userSchema.post('save',function(doc){
    console.log('post save hook is running')
    console.log('saved user: ', doc.email)
})

//Run before user.find Query middleware
userSchema.pre('find',function(){
    console.log('pre find hook is runng')

    // 'this' is the mongoose query
    this.where({isActive:true})
})

//for indexing add this line (jis py bi index lagana chty hain jesy email py lgya hain provide detail)
userSchema.index({email:1}, {unique: true})
const User=mongoose.model('User',userSchema)
export default User;