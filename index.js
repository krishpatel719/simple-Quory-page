const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const methodoverride = require("method-override")

app.use(express.urlencoded({ extended: true }));
app.use(methodoverride("_method"))

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

//we dont have a database to simulate it we have created an array
let posts = [
    {
        id : uuidv4(),
        username : "apnacollege",
        content  : "i dont like coding"
    },
    
    {
        id : uuidv4(),
        username : "krish",
        content  : "i like coding"
    },
    {
        id : uuidv4(),
        username : "xyz",
        contentt  : "i am a roboat"
    }
]

 
app.listen(port, () => {
    console.log(`listening at port:${port}`);
});

app.get("/posts/new", (req,res)=>{
    res.render("form.ejs");
})

app.post("/posts", (req,res)=>{
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({id, username, content});
    res.redirect("/posts")
})

app.get("/posts/:id", (req,res)=>{
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    console.log(post)
    res.render("show.ejs", {post})
})

app.get("/posts", (req, res) => {
    res.render("index.ejs", {posts});
});

app.get("/posts/:id/edit", (req, res) => {
    let {id} =  req.params;
    let post = posts.find((p) => id === p.id)
    res.render("edit.ejs", {post})
})

app.patch("/posts/:id", (req,res)=>{
    let { id } = req.params;
    let newcontent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newcontent;
    res.redirect("/posts")

})

app.delete("/posts/:id", (req,res) => {
 let { id } = req.params;
 posts = posts.filter((p)=> id !== p.id);
 res.redirect("/posts")
 res.send("delete success")  
})