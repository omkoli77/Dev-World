import express from "express";
import connectDb from "./src/database.js";
import User from "./src/models/user.model.js";
const app = express();

app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.post("/api/v1/signup", async (req, res)=>{
    let {name, email, phoneNumber, password, gender} = req.body;
    const user = new User(req.body);
    const registeredUser = await user.save();
    console.log("signup request recived ", registeredUser);
    res.send("User registered successfully");
});

app.get("/api/v1/users", async(req, res)=>{
    console.log("get all users request recived");
    const allUsers = await User.find();
    console.log(allUsers);
    res.send("All Users successfully");
});

app.put("/api/v1/user/:id", async(req, res)=>{
    const {name} = req.body;
    let {id} = req.params;
    const user = await User.findByIdAndUpdate(id, {name},{new: true});
    console.log("Edite User Request Recived ",user);
    res.send("User Updated Successfully");
});

app.delete("/api/v1/user/:id", async(req, res)=>{
    const id = req.params?.id;
    const deletedUser = await User.findByIdAndDelete(id);
    console.log("delete user request recived now id :- ",deletedUser);
    res.send("User Deleted Successfully");
});

connectDb()
.then(()=>{   
    console.log("Database connection was successfully");
    app.listen(8080, ()=>{
        console.log("server is on port 8080")
    });
})
.catch((error)=>{
    console.log("Database Connection Not Connected");
    console.log(error)
});