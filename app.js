const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));


mongoose.connect("mongodb://127.0.0.1:27017/Hospital_Mangement")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


const patientSchema = new mongoose.Schema({
    name: String,
    age: Number,
    disease: String,
    doctorName: String,
    fees: Number
});


const Patient = mongoose.model("patient", patientSchema);


app.get("/", (req, res) => {
    res.render("home");
});


app.get("/insertdata", (req, res) => {
    res.render("form");
});


app.post("/createdata", async (req, res) => {
    console.log(req.body);
    await Patient.create({
        name: req.body.name,
        age: req.body.age,
        disease: req.body.disease,
        doctorName: req.body.doctorName,
        fees: req.body.fees
    });

    res.redirect("/patient");
});


app.get("/patient", async (req, res) => {
    const allpatient = await Patient.find();
    res.render("patient", { allpatient });
});

app.get("/search",(req,res)=>{
    res.render("search",{patients:[]});
});

app.post("/search", async(req,res)=>{
    const patients = await Patient.find({
        name: { $regex: req.body.name, $options: "i" }
    });

    res.render("search",{patient});
});


app.get("/edit/:id", async (req, res) => {
    const data = await Patient.findById(req.params.id);
    res.render("edit", { data });

});


app.post("/update/:id", async (req, res) => {
    await Patient.findByIdAndUpdate(req.params.id, {
        name: req.body.name,
        age: req.body.age,
        disease: req.body.disease,
        doctorName: req.body.doctorName,
        fees: req.body.fees
    });

    res.redirect("/patient");

});


app.get("/delete/:id", async (req, res) => {
    await Patient.findByIdAndDelete(req.params.id);
    res.redirect("/patient");

});

app.listen(3000, () => {
    console.log("Server running at port 3000");
});