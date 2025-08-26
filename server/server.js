import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import cookieParser from 'cookie-parser';

const salt = bcrypt.genSaltSync(10);

const app = express();
app.use(express.json());
app.use(cors({
    origin:["http://localhost:5173"],
    methods:["POST","GET"],
    credentials:true
}));
app.use(cookieParser());

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Indhu@754",
    database:"signup"
});
const verifyUser = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.json({ Status: "Failed", message: "You are not authenticated" });
    } else {
        jwt.verify(token, "jwt-secret-key", (err, decoded) => {
            if (err) {
                return res.json({ Status: "Failed", message: "Token is not valid" });
            } else {
                req.name = decoded.name;
                next();
            }
        })
    }
}

app.get('/', verifyUser, (req,res)=>{
    return res.json({Status:"Success", name:req.name});

})

app.get("/logout", (req,res)=>{ 
    res.clearCookie('token');
    return res.json({Status:"Success"});
})

app.post("/register",(req,res)=>{
    // --- ADD THESE LINES TO PRINT THE VALUES ---
    console.log("Received name:", req.body.name);
    console.log("Received email:", req.body.email);

    const sql = "INSERT INTO login (`name`,`email`,`password`) VALUES (?,?,?)";
    bcrypt.hash(req.body.password.toString(), salt, (err, hash) => {
        if(err) return res.json({Error:"Error for hasing password"});
    const values = [
        req.body.name,
        req.body.email,
        hash
    ]
    db.query(sql, values ,(err, data)=>{
        if(err) {
            console.error("MySQL Error:", err);
            return res.json({Error: "inserting data Error in server"});
        }
        return res.json({Status:"Success"});
    });
})
})

app.post("/login",(req,res)=>{
    const sql = "SELECT * FROM login WHERE email = ?";
    db.query(sql, [req.body.email], (err, data)=>{
        if(err) {
            console.error("MySQL Error:", err);
            return res.json({Error: "Login Error in server"});
        }
        if(data.length > 0){
            bcrypt.compare(req.body.password.toString(), data[0].password, (err, response) => {
                if(response){
                    const name = data[0].name;
                    const token = jwt.sign({name},"jwt-secret-key", {expiresIn: '1d'});
                    res.cookie('token', token);
                    return res.json({Status:"Success"});
                }
                else{
                    return res.json({Status:"Failed", message:"Password did not match!"});
                }
            });
        }else{
            res.json({Status:"Failed", message:"User not found!"});
        }
    });

})

app.listen(8081,()=>{
    console.log("Connected to backend!");
});