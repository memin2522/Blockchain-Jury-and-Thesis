const express = require("express");
const juryRoutes = require("./routes/jury.routes")
const thesisRoutes = require("./routes/thesis.routes")

api = express();
api.use(express.json()); 
api.use(express.static("public"))
api.use("/", juryRoutes);
api.use("/", thesisRoutes);


api.listen(5000, ()=>{
    console.log("http://localhost:5000")
})