const express = require("express");
const { request } = require("node:http");
const app = express();
app.use(express.json());

let employees = [
  {
    id: 1,
    name: "Amit",
    department: "HR",
    salary: 45000,
    skills: ["Communication", "Recruitment"],
  },
  {
    id: 2,
    name: "Neha",
    department: "IT",
    salary: 60000,
    skills: ["JavaScript", "Node.js"],
  },
  {
    id: 3,
    name: "Rohit",
    department: "Accounts",
    salary: 35000,
    skills: ["Tally", "Excel"],
  },
];

//get

app.get("/employees", (request, response) => {
  response
    .status(200)
    .json({ message: "fetch data succesfully", employeesData: employees });
});

//get by id

app.get("/employee/:id", (request, response) => {
  const employeeId = parseInt(request.params.id);
  const employee = employees.find((employee) => employee.id === employeeId);
  if (!employee) {
    response.status(404).json({
      message: "employee Not Found",
    });
  } else {
    response.status(201).json({
      message: "Fetch Data Successfully",
      employeesData: employee,
    });
  }
});

//Get By Name

app.get("/employee/name/:name", (request, response) => {
  const employeeName = request.params.name;
  const employee = employees.find((employee) => employee.name === employeeName);

  if (!employee) {
    response.status(404).json({
      message: "employee No found",
    });
  } else {
    response.status(201).json({
      message: "fatch data Successfully",
      employeesData: employee,
    });
  }
});

// Add new employee

app.post("/addnewemployee", (request, response) => {
  const employee = request.body;
  employees.push(employee);

  response.status(201).json({
    message: "New employee added succesfully",
    newemployee: employee,
  });
});

// patch

app.patch("/ChangeemployeeName/:id", (request, response) => {
  const id = parseInt(request.params.id);
  const employee = employees.find((employee) => employee.id === id);

  if (!employee) {
    response.status(404).json({ message: "employee not found" });
  }
  if (request.body.name) {
    employee.name = request.body.name;
  }

  response.status(201).json({
    message: "employee Update successfully",
    employee: employee,
  });
});

//put

app.put("/updateemployee/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age, address } = req.body;
  const index = employees.findIndex((u) => u.id === id);

  if (index === -1) {
    res.json({ message: "employee not found" });
  }
  employees[index] = { id, name, age, address };
  res.json({
    message: "employee Update successfully",
    employee: employees[index],
  });
});

//delate employee

app.delete("/deleteemployee/:id", (req, res) => {
  const employeeId = parseInt(req.params.id);

  const employeeIndex = employees.findIndex(
    (employee) => employee.id === employeeId,
  );
  if (employeeIndex === -1) {
    return res.status(404).json({ message: "employee not found!" });
  }
  const deletedemployee = employees.splice(employeeIndex, 1);
  res.json({
    message: "employee deleted successfully!",
    deletedData: deletedemployee[0],
  });
});

app.listen(3000, () => {
  console.log("3000 Server is running....");
});
