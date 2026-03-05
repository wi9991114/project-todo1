const express = require("express")
const app = express()

const tasksRoutes = require("./routes/tasks")

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(function(request,response,next){

response.setHeader("Access-Control-Allow-Origin","*")
next()

})

app.use("/",tasksRoutes)

app.listen(3000,function(){

console.log("Server started on port 3000")

})