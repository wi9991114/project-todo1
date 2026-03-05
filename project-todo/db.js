const sqlite3 = require("sqlite3").verbose()

const database = new sqlite3.Database("database.sqlite")

database.serialize(function(){

database.run(`
CREATE TABLE IF NOT EXISTS tasks(
id INTEGER PRIMARY KEY AUTOINCREMENT,
text TEXT,
completed INTEGER
)
`)

})

module.exports = database