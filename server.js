
const express = require("express");
const app = express();
app.use(express.json());

let students = [
  { id: 1, name: "Rohit Kumar", city: "Patna", email: "rohit@gmail.com" },
  { id: 2, name: "Karan Kumar", city: "Chapra", email: "karan@gmail.com" },
  { id: 3, name: "Ram Kumar", city: "Asam", email: "ram@gmail.com" },
  { id: 4, name: "Raman Kumar", city: "Chapra", email: "raman@gmail.com" },
];

// all data show- get method
app.get("/Allstudent", (request, response) => {
  response.status(200).json({
    message: "Data fetch successfully ",
    data: students,
  });
});


//server running
app.listen(4000, () => {
  console.log(" Server is running ");
});
