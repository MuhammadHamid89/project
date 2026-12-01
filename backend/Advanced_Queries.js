import 'dotenv/config'
import express from 'express';
import connectionDB from './config/db.js';
import Students from './models/student2.js';



const app = express()

const PORT = process.env.PORT || 3000


async function run() {
    await connectionDB()

    
const addStudents=async()=>{
    await Students.deleteMany({})
    const inserted = await Students.insertMany( // FIX: innerMany -> insertMany
        [
            {
                name:'Ali',
                age:20,
                city:'Lahore',
                skills:['javascript', 'react'],
                courses:[
                    {name:'javascript',marks:86},
                    {name:'MongoDB',marks:78},
                ],
            },
            {
                name:'Ahmed',
                age:24,
                city:'Karachi',
                skills:['Node.js','MongoDB'],
                courses:[
                    {name:'node.js',marks:88},
                    {name:'MongoDB',marks:68},
                ]
            }
        ]
    )
    console.log('students added:', inserted.length)
}
        // await addStudents() //this function comment for check result after it run)

        // 2:-  logical operator
        // const findWithAnd=async()=>{
        //     const stu=await Students.find({
        //         $and : [{city:'Lahore'},{age:{ $gte :18 }}]
        //     })
        //     console.log(stu)
        // }
        // await findWithAnd()  // call function

        // // 2: logical And operator shorter way
        // const greaterAge=async()=>{
        //     const stu=await Students.find({
        //         city:"Lahore",
        //         age: {$gte :20}
        //     })
        //     console.log(stu)
        // }
        // await greaterAge() // function call




        // 3: logical OR operator
        // const orStu=async()=>{
        //     const stu=await Students.find({
        //         $or: [{city: "Lahore"}, {city : "Karachi"}]
        //     })
        //     console.log(stu)
        // }
        // await orStu()  // function call




        //4 : - logical operator find with NOR
        // const findwithNor=async()=>{
        //     const stu=await Students.find({
        //         $nor: [{city: "Lahore"}, {age : 20}]
        //     })
        //     console.log(stu)
        // }
        // await findwithNor()  // function call



        //5 :- not
        // const findwithNot=async()=>{
        //     const stu=await Students.find({
        //        age:{
        //         $not : {$gt:22}
        //        }
        //     })
        //     console.log(stu)
        // }
        // await findwithNot()  // function call




        // // 6:- Regax Quries
        // const nameStartWithA=async()=>{
        //     const stu=await Students.find({
        //        name: {$regex: '^A' , $options:'i'}
        //     })
        //     console.log(stu)
        // }
        // await nameStartWithA() // call function output karachi




        //7 : Name contain text
        //  const nameContainText=async()=>{
        //     const stu=await Students.find({
        //        name: {$regex: 'ah' , $options:'i'} // i mean case-insensitive
        //     })
        //     console.log(stu) // call function name start like ah=ahmad
        // }
        // await nameContainText()



        // 8 :- Arrays Querires
        // const findMongoDBStudents=async()=>{
        //     const stu= await Students.find({
        //         skills: "MongoDB"
        //     })
        //     console.log(stu)
        // }
        // await findMongoDBStudents() // call function


        
        // 9: - logical IN operator
        // const findWIthIn=async()=>{
        //     const stu=await Students.find({
        //         skills:{
        //             $in:['javascript', 'node.js']
        //         }
        //     })
        //     console.log(stu)
        // }
        // await findWIthIn()



        // 10: Logical ALL operator
        //  const findWIthAll=async()=>{
        //     const stu=await Students.find({
        //         skills:{
        //             $all:['javascript', 'mongoDB']
        //         }
        //     })
        //     console.log(stu)
        // }
        // await findWIthAll()



        // 11:  - logical operator with Size
         const findWithSize=async()=>{
            const stu=await Students.find({
                skills:{
                    $size:2
                }
            })
            console.log(stu)
        }
        await findWithSize()
    app.listen(PORT, () => {
        console.log(`server run on http://localhost:${PORT}`)
    })
}

run()