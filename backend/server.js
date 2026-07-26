import app from "./src/app.js";

app.get('/',(req,res)=>{
    res.send("hello worls")
});

app.listen(3000,()=>{
    console.log("server is running on http://localhost:3000");
})