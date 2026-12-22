import mongoose from 'mongoose';

//1-create a schema for the notes collection
//2-create a model for the notes collection
const noteSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:true   
        },
        content:{
            type:String,
            required:true
        }
    },
    {timestamps:true}//createdAt and updatedAt fields will be automatically added to the schema
);

const Note = mongoose.model('Note',noteSchema);

export default Note;
