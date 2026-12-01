
import 'dotenv/config'
import express from 'express';
import connectionDB from './config/db.js';
import Student from './models/student.js';


const app = express()

const PORT = process.env.PORT || 3000

async function run() {
    await connectionDB()


    const createStudent=async(studentData)=>{
        try{
            const student=await Student.create(studentData)
            console.log('student created successfully')
            console.log(student)
            return student
        } catch(error){
            if(error.name==='ValidationError'){
                const message=Object.values(error.errors).map((item)=>item.message)
                console.log('validation failed')
                console.log(message)
                return
            }
            const lines = error.message.split(', ')
            console.log('something went wrong:')
            lines.forEach((line) => console.log('  ' + line))
        }
    }

    await createStudent({
        name:'hamid',
        email:'ali@example.com',
        age:20,
        course:'sqa',
        score:85,
    })
    
    app.listen(PORT, () => {
        console.log(`server run on http://localhost:${PORT}`)
    })
}

run()