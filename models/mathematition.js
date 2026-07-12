const mongoose = require("mongoose")

const mathematitionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 20
    } ,
    nickName: {
        type: String,
        minLength: 3,
        maxLength: 20
    },
    fields: {
        type:String,
        enum: ["Algebra", "Anlysis", "Cryptography", "Combinatorx", "Geometry", "Number Theory", "Discrete Mathematics", "Probability", "Else"],
        required: true
    },
    mostPopulerWork: {
        type: String
    },
    birth: {
        type: Number,
        required: true,
        min: -5000,
        max: 2020
    }, death: {
        type: Number,
        min: -5000,
        max: 2026
    } 

})

const mathematition = mongoose.model("mathematition", mathematitionSchema)
module.exports = mathematition