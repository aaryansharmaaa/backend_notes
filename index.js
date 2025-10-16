const express=require('express');
const server=express();
require('dotenv').config();
const mongoose=require('mongoose');
const {Schema}=mongoose;
const cors=require('cors');


const productRoutes=require('./Routes/productRoutes.js');
const userRoutes=require('./Routes/userRoutes.js');


server.use(cors());
server.use(express.json());
server.use(express.static('static'));
server.use('/products',productRoutes.productRoute);
server.use('/users',userRoutes.userRoute);
server.use('*',(req,res)=>{
    res.sendFile(__dirname+'./build/index.html');
})


//Databse connection code here...

main().catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/ecommerse');
    console.log("Database connected");
};


server.listen(process.env.PORT,(err)=>{
    if(err){
        console.log(err);
    }
    else{
        console.log(`The server is running on port number ${process.env.PORT}`);
    }
})