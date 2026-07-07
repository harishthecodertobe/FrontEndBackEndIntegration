const mongoose = require("mongoose");


const notesSchema = new mongoose.Schema({
    title:String,
    description:String,
})
const NoteModel = mongoose.model("mama",notesSchema);
module.exports = NoteModel;