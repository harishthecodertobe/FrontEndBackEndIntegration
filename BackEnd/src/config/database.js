const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");
function connectTodb(){
    mongoose.connect(
        process.env.MONGO_URI
    )
    .then(()=>{
        console.log("Connected to MongoDB");
    })
}
module.exports= connectTodb;