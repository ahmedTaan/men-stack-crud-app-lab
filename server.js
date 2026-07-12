const express = require("express")
const dotenv = require("dotenv").config()
const mongoose = require("mongoose")
// const methodOverride = require("method-override")
const app = express()
const mathematition = require("./models/mathematition")
const morgan = require("morgan")

app.use(morgan("dev"))
// app.use(methodOverride("_Ahmed"))
app.use(express.urlencoded({ extended: false }))
app.use(express.static("public"))

// 1
app.listen(3000, async () => {
    try {
        let hi = await mongoose.connect(process.env.DATABASE_CONNECTION)
        console.log("connected")
    } catch (hi) {
        console.log("Error in 1")
    }
})

// 2 homepage
app.get("/", (req, res) => {
    res.render("homePage.ejs")
})

// 3 read
app.get("/math/list", async (req, res) => {
    try {
        let allMath = await mathematition.find()
        res.render("ListMath.ejs", { allMath })
    } catch (hi) {
        console.log("Error in 3")
    }
})

// 4 creat
app.get("/math/add", (req, res) => {
    res.render("AddMath.ejs")
})
// 5
app.post("/add", async (req, res) => {
    console.log(req.body)
    try {
        let addMath = await mathematition.create(req.body)
        console.log(`${addMath} created successfully`)
        res.redirect("/math/list")
    } catch (hi) {
        console.log("Error in 5" + hi)
    }
})

// 6 read one
app.get("/math/list/:id", async (req, res) => {
    try {
        let thisOne = await mathematition.findById(req.params.id)
        res.render("oneDetails.ejs", { maths: thisOne })
    } catch (hi) {
        console.log("Error in 6")
    }
})

// 7 edit
app.get("/math/edit/:id", async (req, res) => {
    try {
        let thisOne = await mathematition.findById(req.params.id)
        console.log(thisOne)
        res.render("EditMath.ejs", { maths: thisOne })
    } catch (hi) {
        console.log("Error in 7")
    }
})
// 8
app.post("/math/edit/:id", async (req, res) =>{
    try{
        let toEdit = await mathematition.findByIdAndUpdate(req.params.id ,req.body)
        res.redirect("/math/list/"+req.params.id)
    } catch (hi){
        console.log("Error in 8")
    }
})

// 9 delet
app.get("/math/delete/:id", async (req,res)=>{
    try{
        let deleted = await mathematition.findByIdAndDelete(req.params.id)
        res.redirect("/math/list")
    }catch(hi){
        consolde.log("Error in 9")
    }
})