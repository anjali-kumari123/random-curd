const express = require("express");
const app = express();
app.use(express.json());

let subjects = [
  {
    id: 1,
    Name: "Rahul Kumar",
    rollNo: "BCA101",
    department: "Computer Science",
  },
  { id: 2, Name: "Priya Singh", rollNo: "BBA202", department: "Management" },
  {
    id: 3,
    Name: "Piyush Verma",
    rollNo: "BCA303",
    department: "Computer Science",
  },
];

//get

app.get("/subjects", (request, response) => {
  response
    .status(200)
    .json({ message: "fetch data succesfully", subjectsData: subjects });
});

//get by id

app.get("/subject/:id", (request, response) => {
  const subjectId = parseInt(request.params.id);
  const subject = subjects.find((subject) => subject.id === subjectId);
  if (!subject) {
    response.status(404).json({
      message: "subject Not Found",
    });
  } else {
    response.status(201).json({
      message: "Fetch Data Successfully",
      subjectsData: subject,
    });
  }
});

//Get By Name

app.get("/subject/name/:name", (request, response) => {
  const subjectName = request.params.name;
  const subject = subjects.find((subject) => subject.name === subjectName);

  if (!subject) {
    response.status(404).json({
      message: "subject No found",
    });
  } else {
    response.status(201).json({
      message: "fatch data Successfully",
      subjectsData: subject,
    });
  }
});

// Add new subject

app.post("/addnewsubject", (request, response) => {
  const subject = request.body;
  subjects.push(subject);

  response.status(201).json({
    message: "New subject added succesfully",
    newsubject: subject,
  });
});

// patch

app.patch("/ChangesubjectName/:id", (request, response) => {
  const id = parseInt(request.params.id);
  const subject = subjects.find((subject) => subject.id === id);

  if (!subject) {
    response.status(404).json({ message: "subject not found" });
  }

  if (request.body.name) {
    subject.name = request.body.name;
  }

  response.status(201).json({
    message: "subject Update successfully",
    subject: subject,
  });
});

//put

app.put("/updatesubject/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age, address } = req.body;
  const index = subjects.findIndex((u) => u.id === id);

  if (index === -1) {
    res.json({ message: "subject not found" });
  }
  subjects[index] = { id, name, age, address };

  res.json({
    message: "subject Update successfully",
    subject: subjects[index],
  });
});

//delate subject

app.delete("/deletesubject/:id", (req, res) => {
  const subjectId = parseInt(req.params.id);

  const subjectIndex = subjects.findIndex(
    (subject) => subject.id === subjectId,
  );

  if (subjectIndex === -1) {
    return res.status(404).json({ message: "subject not found!" });
  }

  const deletedsubject = subjects.splice(subjectIndex, 1);
  res.json({
    message: "subject deleted successfully!",
    deletedData: deletedsubject[0],
  });
});

app.listen(3000, () => {
  console.log("3000 Server is running....");
});
