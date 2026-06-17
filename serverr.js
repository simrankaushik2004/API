// import express from "express";
// // import mysql from "mysql2";

// const app=express()
// const PORT=8000

// // const fs=require("fs")


// // const mysql = require("mysql2");
// import mysql from "mysql2/promise";
// const db=await mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     password:"shyam@8764"
//     // database:"simran"
//  })
// console.log("my sql connected succesfully")
// // const app=express()






// app.use(express.json());

// app.get("/employees", (req, res) => {
//     const sql = "SELECT * FROM employees";

//     db.query(sql, (err, result) => {
//         if (err) throw err;
//         res.json(result);
//     });
// });
// // const express=require("express")
// // const app=express()
// // const PORT=8000
// // var users=require("./MOCK_DATA.json")
// // const fs=require("fs")

// // //Routes
// // // app.get('/', (req, res) => {
// // //     res.send('Hello, World!')
// // // })

// // // //  this is the html 
// // // app.get("/users", (req, res) => {
// // //     const html = `
// // //     <ul>
// // //     ${users.map(user => `<li>${user.first_name} ${user.last_name}</li>`).join('')}
// // //     </ul>
// // //     `
// // //     res.send(html)
// // // })


// // app.use(express.urlencoded({extended:false}))
// // app.route("/api/users")
// //     .get((req, res) => {
// //     return res.json(users)

// // }
// //     )


// // app.route("/api/users/:id")
// // // .delete((req, res) => {
// // //     const id = parseInt(req.params.id);

// // //     users = users.filter((u) => u.id !== id);

// // //     return res.json({
// // //         status: "done",
// // //         users,
// // //     });
// // // });


// // app
// // .route("/api/users/:id")
// // .delete((req, res) => {
// //     const id=parseInt(req.params.id);
// //     users=users.filter(i=>i.id!=id)
// //     return res.json({status:"done",users})})
// // app.
// //     route("/api/users/:id")
// //     .get((req, res) => {
// //     const id=Number(req.params.id)
// //     const user=users.find((user)=>user.id===id)
// //     return res.json(user)})


// //     .put( (req, res) => {
// //         users.update((users)=>users.id==id)
// //         return res.json({status:"done"})})
    
// //     // return res.json({status:"pending"})});

// // app.post("/api/users", (req, res) => {
// //     const body=req.body;
// //     // console.log("Body",body)
// //     users.push({...body, id:users.length+1})
// //     fs.writeFile("MOCK_DATA.json",JSON.stringify(users),(err,data)=>{
// //     return res.json({status:"pending"})})
// // })

// // app.listen(PORT,()=>{

// //     console.log(`server is running on port ${PORT}`)
// // })

import express from "express";
import mysql from "mysql2/promise";

const app = express();
const PORT = 8000;
const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "shyam@8764",
    database: "company_db"
});

console.log("MySQL Connected Successfully");

app.use(express.json());

app.get("/employees", async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM employees"
        );

        res.json(rows);
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});


// app.use(express.json());
// app.get("/employees/:id", async (req, res) => {
//     try {
//         const [rows] = await db.query(
//             "SELECT * FROM employees where id=?",
//              [id]
//         );

//         res.json(rows);
//     } catch (err) {
//         res.status(500).json({
//             error: err.message
//         });
//     }
// });



app.get("/employees/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [rows] = await db.query(
            "SELECT * FROM employees WHERE id = ?",
            [id]
        );

        res.json(rows);
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
// app.get("/employees/:id", async (req, res) => {
//     try {
//         const { id } = req.params;

//         const [rows] = await db.query(
//             "SELECT * FROM employees WHERE id = ?",
//             [id]
//         );

//         res.json(rows);
//     } catch (err) {
//         res.status(500).json({
//             error: err.message
//         });
//     }
// });


// app.post("/employees", async (req, res) => {
//     try {
//         const [rows] = await db.query(
//             "INSERT INTO employees (name,email,department,salary) VALUES (?,?,?,?)", 
//             [name, email, department, salary]

//         );

//         res.json(rows);
//     } catch (err) {
//         res.status(500).json({
//             error: err.message
//         });
//     }
// });

app.post("/employees", async (req, res) => {
    try {
        const { name, email, department, salary } = req.body;

        const [result] = await db.query(
            "INSERT INTO employees (name, email, department, salary) VALUES (?, ?, ?, ?)",
            [name, email, department, salary]
        );

        res.json({
            message: "Employee added successfully",
            id: result.insertId
        });
    } catch (err) {
       return res({status:"something is wrong"})
    }
});




app.use(express.json());
app.put("/employees/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const {
            name,
            email,
            department,
            salary
        } = req.body;

        const sql =
            "UPDATE employees SET name=?, email=?, department=?, salary=? WHERE id=?";

        const [result] = await db.query(
            sql,
            [name, email, department, salary, id]
        );

        res.json({
            message: "Employee Updated Successfully"
        });

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
app.use(express.json());

app.delete("/employees/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const sql =
            "DELETE FROM employees WHERE id=?";

        const [result] = await db.query(
            sql,
            [id]
        );

        res.json({
            message: "Employee Deleted Successfully"
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});


app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});