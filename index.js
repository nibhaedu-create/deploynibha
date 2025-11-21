const express=require('express');
const app=express();
app.use(express.json());


const arr=[{
    "name":"nibha",
    "age":18

},{
    "name":"saloni",
    "age":20
}]

app.get('/adddata',(req,res)=>{
res.json(arr);
});
app.listen(3000,()=>{
    console.log("server is running succesfully..");
});