const express = require("express");
const app = express();
app.use(express.json());

let teachers = [
  {
    id: 1,
    name: "Ritik Sir",
    subject: "Mathematics",
    salary: 50000,
    experience: 8,
  },
  {
    id: 2,
    name: "Anita Ma'am",
    subject: "English",
    salary: 45000,
    experience: 6,
  },
  {
    id: 3,
    name: "Rakesh Sir",
    subject: "Computer Science",
    salary: 55000,
    experience: 4,
  },
  { id: 4, name: "Amit sir", subject: "Science", salary: 48000, experience: 5 },
];
app.get("/teachers", (request, response) => {
  response.status(200).json({
    message: "fetch data succesfully",
    teachersData: teachers,
  });
});

//get by id

app.get("/teacher/:id", (request, response) => {
  const teacherId = parseInt(request.params.id);
  const teacher = teachers.find((teacher) => teacher.id === teacherId);
  if (!teacher) {
    response.status(404).json({
      message: "teacher Not Found",
    });
  } else {
    response.status(201).json({
      message: "Fetch Data Successfully",
      teachersData: teacher,
    });
  }
});

//Get By Name

app.get("/teacher/name/:name", (request, response) => {
  const teacherName = request.params.name;
  const teacher = teachers.find((teacher) => teacher.name === teacherName);

  if (!teacher) {
    response.status(404).json({
      message: "teacher No found",
    });
  } else {
    response.status(201).json({
      message: "fatch data Successfully",
      teachersData: teacher,
    });
  }
});

// Add new teacher

app.post("/addnewteacher", (request, response) => {
  const teacher = request.body;
  teachers.push(teacher);

  response.status(201).json({
    message: "New teacher added succesfully",
    newteacher: teacher,
  });
});

// patch

app.patch("/ChangeteacherName/:id", (request, response) => {
  const id = parseInt(request.params.id);
  const teacher = teachers.find((teacher) => teacher.id === id);

  if (!teacher) {
    response.status(404).json({ message: "teacher not found" });
  }

  if (request.body.name) {
    teacher.name = request.body.name;
  }
  response.status(201).json({
    message: "teacher Update successfully",
    teacher: teacher,
  });
});

//put

app.put("/updateteacher/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age, address } = req.body;
  const index = teachers.findIndex((u) => u.id === id);

  if (index === -1) {
    res.json({ message: "teacher not found" });
  }
  teachers[index] = { id, name, age, address };

  res.json({
    message: "teacher Update successfully",
    teacher: teachers[index],
  });
});

//delate teacher

app.delete("/deleteteacher/:id", (req, res) => {
  const teacherId = parseInt(req.params.id);

  const teacherIndex = teachers.findIndex(
    (teacher) => teacher.id === teacherId,
  );

  if (teacherIndex === -1) {
    return res.status(404).json({ message: "teacher not found!" });
  }
  const deletedteacher = teachers.splice(teacherIndex, 1);
  res.status(200).json({
    message: "teacher deleted successfully!",
    deletedData: deletedteacher[0],
  });
});

app.listen(3000, () => {
  console.log("3000 Server is running....");
});
