const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,},
    
    age: {
        type: Number,
        required: true,}, 
    
    address: {
        type: String,
        required: true,},  

    phone: {
        landline:{ type: String , required: true},
        mobile: { type: String , required: true},
    },

    skills: [ { type: String } ]
},
{

    timestamps: true,
});
   

module.exports = mongoose.model("User", userSchema);
