var express = require("express");
var userRoute = require("./routes/user");
var adminRoute = require("./routes/admin");
var bodyparser = require("body-parser");
var upload = require("express-fileupload");
var session = require("express-session");
var cookieParser = require("cookie-parser");
require("dotenv").config();

var app = express();
app.use(cookieParser());
app.use(bodyparser.urlencoded({extended:true}));
app.use(upload());
app.use(express.static("public/"))
app.use(session({
    saveUninitialized:true,
    resave:true,
    secret:"wertyui"
}))

app.use("/",userRoute);
app.use("/admin",adminRoute);

app.listen(1000 || process.env.PORT);