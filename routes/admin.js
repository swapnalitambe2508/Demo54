var express = require("express");
var route = express.Router();
var exe = require("../connection")
var jwt = require("jsonwebtoken");

let KEY ="qwertyui";

route.get("/login",function(req,res){
    res.render("admin/login.ejs");
})

route.post("/do_login",async function(req,res){
    let sql = `SELECT * FROM user WHERE email ='${req.body.email}' AND password ='${req.body.password}'`
    let data = await exe(sql);
    if (data.length>0){
       let token = jwt.sign({email:req.body.email},KEY);
       res.cookie("token",token);
       res.redirect("/admin");
    }else{
        res.redirect("/admin/login")
    }
  
})

function verifyToken(req,res,next){
      let token = req.cookies.token;

   if(!token){
    res.redirect("/admin/login")
   }else{
    next();
   }
}

route.get("/dashbord",verifyToken,function(req,res){
    res.render("admin/dashbord.ejs")
})
route.get("/",verifyToken,function(req,res){
    res.render("admin/dashbord.ejs");
})

route.get("/hero_section",verifyToken,async function(req, res){
    let sql = `SELECT * FROM hero_section`
    let data = await exe(sql);
    let obj={"info":data}
    res.render("admin/Hero_Section.ejs",obj);
});


route.post("/save_hero_section",async function(req,res){
   let d =  req.body;
    //part1
    let img = Date.now()+req.files.hero_image.name;
    req.files.hero_image.mv("public/"+img);

    //part 2

 var sql = `UPDATE hero_section 
                   SET
                    hero_image='${img}', 
                       fullname='${d.fullname}', 
                       position='${d.position}',      
                       details='${d.details}' 
                   WHERE hero_section_id= 1`;

                   let data = await exe(sql);

   res.redirect("/admin/hero_section");
})

route.get("/about",verifyToken, function(req, res){ 
    res.render("admin/About.ejs");
});
route.post("/save_about",async function(req,res){
   
      let d = req.body;

    let sql = `UPDATE about SET
    title ='${d.title}',
    details ='${d.details}'
    WHERE about_id=1`;

    let data = await exe (sql);

    res.redirect("/admin/about")
})

route.get("/skills",verifyToken,async function(req, res){
     let sql =`SELECT * FROM skills`
     let skills = await exe(sql);
     let obj = {"skills":skills}
    res.render("admin/skills.ejs",obj);
})

route.post("/save_skills",async function(req,res){
    let sql = `INSERT INTO skills(skills)
    VALUES('${req.body.skills}')`
    let data = await exe(sql);
    res.redirect("/admin/skills")
})

route.get("/delete_skills/:id", async function (req,res) {
    let id = req.params.id;
    let sql =`DELETE  FROM skills WHERE skills_id='${id}'`
    let data = await exe(sql);
    res.redirect("/admin/skills")
})

// route.get("/edit_skills/:id", async function (req,res) {
//     let id = req.params.id;
//     let sql =`SELECT * FROM skills WHERE skills_id='${id}'`;
//     let skill = await exe(sql);
//     res.render("admin/edit_skills.ejs", obj);
// })

route.get("/education",verifyToken,async function(req,res){
    let sql = `SELECT * FROM education`
    let education = await exe (sql);
    let obj = {"education_list":education}
    res.render("admin/education.ejs",obj)
})

route.post("/save_education",async function(req,res){
    var d = req.body;
    let sql =`INSERT INTO education(education,startYear,endYear,collegeName)
    VALUES('${d.education}','${d.startYear}','${d.endYear}','${d.collegeName}')`
    var data = await exe(sql);
    res.redirect("/admin/education")
})
route.get("/delete_education/:id", async function (req,res) {
    let id = req.params.id;
    let sql =`DELETE  FROM education WHERE id='${id}'`
    let data = await exe(sql);
    res.redirect("/admin/education")
})
route.get("/edit_education/:id", async function(req,res){

    let id = req.params.id;

    let sql = `SELECT * FROM education WHERE id='${id}'`;

    let education = await exe(sql);

    let obj = { education : education[0] };

    res.render("admin/edit_education.ejs", obj);
});

route.post("/update_education", async function(req,res){

    let d = req.body;

    let sql = `UPDATE education SET 
                    education='${d.education}',
                    startYear='${d.startYear}',
                    endYear='${d.endYear}',
                    collegeName='${d.collegeName}'
                   WHERE id='${d.id}'`; 

    let data = await exe(sql);

    res.redirect("/admin/education");
});
route.get("/edit_skills/:id", async function(req,res){

    let id = req.params.id;

    let sql = `SELECT * FROM skills WHERE skills_id='${id}'`;

    let skill = await exe(sql);

    let obj = { skill : skill[0] };

    res.render("admin/edit_skills.ejs", obj);
});
route.post("/update_skills", async function(req,res){

    let d = req.body;

    let sql = `UPDATE skills SET
    skills='${d.skills}'
    WHERE skills_id='${d.skills_id}'`;

    let data = await exe(sql);

    res.redirect("/admin/skills");
});

route.get("/project",verifyToken, async function(req,res){

    let sql = `SELECT * FROM project`;
    let data = await exe(sql);
    let obj = { project : data };

    res.render("admin/project.ejs", obj);
});

route.post("/save_project", async function(req,res){
    let d = req.body;

    // Upload image
    let img = Date.now() + req.files.image.name;
    req.files.image.mv("public/" + img);

    // Insert data
    let sql = `INSERT INTO project(title,image,technology,details)
               VALUES
               ('${d.title}','${img}','${d.technology}','${d.details}')`;

    let data = await exe(sql);

    res.redirect("/admin/project");
});

route.get("/contact",verifyToken,async function(req,res){
    let sql = `SELECT * FROM contact_messages`
    let data = await exe (sql);
    let obj = {"contact_messages":data}
    res.render("admin/contact.ejs",obj)
})

module.exports = route;       
