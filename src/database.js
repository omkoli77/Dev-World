import mongoose from "mongoose";

const connectDb = async function(){
    await mongoose.connect("mongodb+srv://koliom19:0sTblEcB6uQ9ifD3@cluster0.rociihj.mongodb.net/dev-world?retryWrites=true&w=majority&appName=Cluster0");
};

export default connectDb;