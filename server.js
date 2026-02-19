const express = require("express");
const app = express();
app.use(express.json());

let students = [
  { id: 1, name: "ajeet", city: "Patna", email: "ajeet@gmail.com" },
  { id: 2, name: "raman Kumar", city: "Chapra", email: "raman@gmail.com" },
  { id: 3, name: "Ram Kumar", city: "Asam", email: "ram@gmail.com" },
  { id: 4, name: "Rohan Kumar", city: "Chapra", email: "rohan@gmail.com" },
];

// all data show- get method
app.get("/Allstudent", (request, response) => {
  response.status(200).json({
    message: "Data fetch successfully ",
    data: students,
  });
});

// student get by id get method
app.get("/student/:id", (request, response) => {
  const StudentId = parseInt(request.params.id);
  const StudentData = students.find((s) => s.id === StudentId);
  if (!StudentData) {
    return response.status(404).json({
      message: " student not found",
    });
  } else {
    response.status(200).json({
      message: " Get student successfully ",
      data: StudentData,
    });
  }
});

// add -post method
app.post("/addNew/student", (request, response) => {
  const newStudent = request.body;
  students.push(newStudent);
  response.status(201).json({
    message: "student added successfully",
    data: newStudent,
  });
});

// update specific fields - patch method
app.patch("/StudentUpdate/:id", (request, response) => {
  const StudentId = parseInt(request.params.id);
  const student = students.find((s) => s.id === StudentId);
  if (!student) {
    return response.status(404).json({
      message: " student not found ",
    });
  }
  if (request.body.name) {
    student.name = request.body.name;
  }
  if (request.body.city) {
    student.city = request.body.city;
  }
  if (request.body.email) {
    student.email = request.body.email;
  }
  response.status(201).json({
    message: " student updated successfully ",
    data: student,
  });
});

//  delete -Delete method
app.delete("/deleteStudent/:id", (request, response) => {
  const StudentId = parseInt(request.params.id);
  const index = students.findIndex((s) => s.id === StudentId);

  if (index === -1) {
    return response.status(404).json({
      message: " student not found",
    });
  }
  const studentDelete = students.splice(index, 1);
  response.status(200).json({
    message: " student Deleted successfully ",
    delete: studentDelete,
  });
});

//server running
app.listen(4000, () => {
  console.log(" Server is running ");
});
