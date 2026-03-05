const express = require("express")
const router = express.Router()
const database = require("../db")

router.get("/tasks", function(request, response){

console.log(request.method, request.url)

let filter = request.query.filter
let page = request.query.page || 1
let limit = request.query.limit || 5

let sql = "SELECT * FROM tasks"

if(filter==="active"){
sql += " WHERE completed=0"
}

if(filter==="completed"){
sql += " WHERE completed=1"
}

sql += " LIMIT "+limit+" OFFSET "+((page-1)*limit)

database.all(sql,function(error,rows){

if(error){
return response.json({error:error.message})
}

response.json(rows)

})

})

router.post("/tasks", function(request,response){

console.log(request.method, request.url)

let body = request.body

let sql = `INSERT INTO tasks(text,completed) VALUES('${body.text}',${body.completed})`

database.run(sql,function(error){

if(error){
return response.json({error:error.message})
}

response.json({id:this.lastID})

})

})

router.patch("/tasks/:id", function(request,response){

console.log(request.method, request.url)

let id = request.params.id
let body = request.body

let sql = `UPDATE tasks SET text='${body.text}', completed=${body.completed} WHERE id=${id}`

database.run(sql,function(error){

if(error){
return response.json({error:error.message})
}

response.json({updated:true})

})

})

router.delete("/tasks/:id", function(request,response){

console.log(request.method, request.url)

let id = request.params.id

let sql = `DELETE FROM tasks WHERE id=${id}`

database.run(sql,function(error){

if(error){
return response.json({error:error.message})
}

response.json({deleted:true})

})

})

router.delete("/tasks/completed", function(request,response){

console.log(request.method, request.url)

let sql = "DELETE FROM tasks WHERE completed=1"

database.run(sql,function(error){

if(error){
return response.json({error:error.message})
}

response.json({deleted:true})

})

})

module.exports = router