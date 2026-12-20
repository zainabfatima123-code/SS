
const express = require("express");

const app = express();

app.use(express.json());

app.get("/student", (req, res) => {
  res.send({
    id: 101,
    name: "Rahul",
    department: "CSE"
  });
});

app.post("/student", (req, res) => {
  const student = req.body;

  res.send({
    message: "Student Added Successfully",
    data: student
  });
});

app.put("/student", (req, res) => {
  const student = req.body;

  res.send({
    message: "Student Updated Successfully",
    data: student
  });
});

app.delete("/student", (req, res) => {
  res.send({
    message: "Student Deleted Successfully"
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
