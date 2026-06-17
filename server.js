// // // let http = require('http');
// // // http.createServer(function (req, res) {
// // //   res.writeHead(200, {'Content-Type': 'text/html'});
// // //   res.end('Hello World!');
// // // }).listen(8080);

// // // let cs=12
// // // console.log(cs)

// // // let k=[10,20,30,40]
// // // for (let i of k){
// // //     console.log(i)
// // // }

// // // let name="simran"
// // // console.log(`the namw of the user is ${name}`)

// // // function hello(){
// // //     console.log("hiiii")
// // // }


// // // setTimeout(hello,5000)


// // // //  callback ---> a function which calls inside the another function 
// // // function values(a,b){
// // //     console.log(a+b)
// // // }
// // // function add(a,b,valuesCallback){
// // //     valuesCallback(a,b)
// // // }
// // // add(1,2,values)


// // // function mul(a,b){
// // //     console.log(a*b)

// // // }
// // // function value(a,b,mulCallback){
// // //     mulCallback(a,b)
// // // }
// // // value(2,3,mul)

// // // const hell = ()=>{
// // //     console.log("hello")
// // // }
// // // setTimeout(hell,2000)

// // // age=18
// // // if (age>=18){
// // //     console.log("you are eligible to vote")
// // // } else {
// // //     console.log("you are not eligible to vote")
// // // }


// // // function getdata(dataID,getnextData){
// // //     setTimeout(() => {
// // //         console.log("data",dataID)
// // //         if (getnextData) {
// // //             getnextData()
// // //         }
// // //     }, 2000);
// // // }
// // // getdata(123,()=>{
// // //     getdata(124,()=>{
// // //         getdata(125,()=>{
// // //             console.log("all data fetched")
// // //         })
// // // })
// // // })



// // // const promise=new Promise((resolve,reject)=>{
// // //     console.log("I am promise")
// // // })

// // // async function getData(){
// // //     await getData(1123);
// // //     await getData(1124);
// // //     await getData(1125);
// // //     await getData(1126);
// // //     await getData(1127);
// // //     await getData(1128);

// // // }


// // async function simrannn(){
// //     const fs = require("fs/promises");

// //     try{
// //         console.log("start reading the file")
// //         const data1 = await fs.readFile("simran.txt", "utf8")
// //         const data2 = await fs.readFile("siman1.txt", "utf8")
// //         // const data3 = await fs.readFile("simran2.txt", "utf8")
// //         console.log(data1, data2)
// //     } catch (error) {
// //         console.error("Error occurred:", error)
// //     }
// // }
// // simrannn()

// import mysql from "mysql2/promise";
// const db=await mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     password:"shyam@8764"
//     // database:"simran"
// })
// console.log("my sql connected succesfully")
// const express=require("express")
// const app=express()
// const PORT=8000
// var users=require("./MOCK_DATA.json")
// const fs=require("fs")

// //Routes
// // app.get('/', (req, res) => {
// //     res.send('Hello, World!')
// // })

// // //  this is the html 
// // app.get("/users", (req, res) => {
// //     const html = `
// //     <ul>
// //     ${users.map(user => `<li>${user.first_name} ${user.last_name}</li>`).join('')}
// //     </ul>
// //     `
// //     res.send(html)
// // })


// app.use(express.urlencoded({extended:false}))
// app.route("/api/users")
//     .get((req, res) => {
//     return res.json(users)

// }
//     )


// app.route("/api/users/:id")
// // .delete((req, res) => {
// //     const id = parseInt(req.params.id);

// //     users = users.filter((u) => u.id !== id);

// //     return res.json({
// //         status: "done",
// //         users,
// //     });
// // });


// app
// .route("/api/users/:id")
// .delete((req, res) => {
//     const id=parseInt(req.params.id);
//     users=users.filter(i=>i.id!=id)
//     return res.json({status:"done",users})})
// app.
//     route("/api/users/:id")
//     .get((req, res) => {
//     const id=Number(req.params.id)
//     const user=users.find((user)=>user.id===id)
//     return res.json(user)})


//     .put( (req, res) => {
//         users.update((users)=>users.id==id)
//         return res.json({status:"done"})})
    
//     // return res.json({status:"pending"})});

// app.post("/api/users", (req, res) => {
//     const body=req.body;
//     // console.log("Body",body)
//     users.push({...body, id:users.length+1})
//     fs.writeFile("MOCK_DATA.json",JSON.stringify(users),(err,data)=>{
//     return res.json({status:"pending"})})
// })

// app.listen(PORT,()=>{

//     console.log(`server is running on port ${PORT}`)
// })

