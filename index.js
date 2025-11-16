import express from 'express';
import bodyParser from 'body-parser';
import axios from 'axios';

const app= express();
const port= 3000;


app.get("/",async (req,res)=>{
    const result= await axios.get("https://official-joke-api.appspot.com/random_joke");
    const response= result.data;
    console.log(response);
    res.render("index.ejs", response);
});

app.post("/",async (req,res)=>{
    const result= await axios.get("https://official-joke-api.appspot.com/random_joke");
    const response= result.data;
    console.log(response);
    res.render("index.ejs", response);
});

app.listen(port, ()=>{
    console.log(`Server running on port ${port}`);
});