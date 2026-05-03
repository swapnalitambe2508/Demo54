var mysql = require("mysql2");
var util = require("util");

var conn = mysql.createConnection({
    host:"brsspyimvvezomklpq04-mysql.services.clever-cloud.com",
    user:"u2dghvqpyeef8vtw",
    password:"Bwi54UTQLUvXabRT1CnH",
    database:"brsspyimvvezomklpq04"
})

var exe =  util.promisify(conn.query).bind(conn);       

module.exports = exe;  