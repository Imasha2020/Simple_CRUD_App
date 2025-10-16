const express = require("express");
const cors = require("cors");
const mysql = require("mysql");

const app = express();

app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host : "localhost" ,
    user : "root" ,
    password : "" ,
    database : "CRUD"
});


app.get("/ReadData" , (req , res)=>{
    const sql = "select * from student";
    db.query(sql , (err , data) => {
        if(err){
            return res.json("Error");
        }else{
            return res.json(data);
        }
    });
});

app.post("/createData" , (req , res)=>{
    //console.log(req.body);
    const sql = "INSERT INTO student( `Name`, `Email`) VALUES ( ? );";
    const values = [
        req.body.name ,
        req.body.email
    ];
    db.query(sql ,[values] , (err , data) => {
        if(err){
            return res.json("Error");
        }else{
            return res.json(data);
        }
    });
});

app.put("/updateData/:id" , (req , res)=>{
    //console.log(req.body);
    const sql = "update student set Name = ? , Email = ? where ID =?;";
    const values = [
        req.body.name ,
        req.body.email
    ];

    const id = req.params.id;
    db.query(sql ,[...values ,id]  , (err , data) => {
        if(err){
            return res.json("Error");
        }else{
            return res.json(data);
        }
    });
});

app.delete("/deleteData/:id" , (req , res)=>{
    //console.log(req.body);
    const sql = "delete from student where ID =?;";
    const id = req.params.id;
    db.query(sql ,[id]  , (err , data) => {
        if(err){
            return res.json("Error");
        }else{
            return res.json(data);
        }
    });
});

app.listen(5000 , ()=>{
    console.log("Listening");
})