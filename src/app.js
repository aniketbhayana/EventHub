import express from "express";

const app=express();

app.use(express.json());


app.get('/api/health',(req,res)=>{
    res.json({
        status:"ok",
        message:"EventHhub is running"
    });
});

app.use((req,res)=>{
    res.status(404).json({
        status:"404",
        message:"Invalid page"
    });
});

export default app;