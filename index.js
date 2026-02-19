const express = require("express");
const app = express();
app.use(express.json());

let users = [
  { id: 1, name: "Rohit Kumar", city: "Patna", email: "rohit@gmail.com" },
  { id: 2, name: "Karan Kumar", city: "Chapra", email: "karan@gmail.com" },
  { id: 3, name: "Ram Kumar", city: "Asam", email: "ram@gmail.com" },
  { id: 4, name: "Raman Kumar", city: "Chapra", email: "raman@gmail.com" },
];

// all data show- get method
app.get("/AllUser", (request, response) => {
  response.status(200).json({
    message: "Data fetch successfully ",
    data: users,
  });
});

// user get by id get method
app.get("/user/:id", (request, response) => {
  const UserId = parseInt(request.params.id);
  const UserData = users.find((u) => u.id === UserId);
  if (!UserData) {
    return response.status(404).json({
      message: " user not found",
    });
  } else {
    response.status(200).json({
      message: " Get user successfully ",
      data: UserData,
    });
  }
});

//  get by name get method
app.get("/user/name/:name", (request, response) => {
  const UserName = request.params.name;
  const UserData = users.find((u) => u.name === UserName);
  if (!UserData) {
    return response.status(404).json({
      message: " user not found",
    });
  } else {
    response.status(200).json({
      message: " Get user successfully ",
      data: UserData,
    });
  }
});

// add -post method
app.post("/addNew/user", (request, response) => {
  const newUser = request.body;
  users.push(newUser);
  response.status(201).json({
    message: "user added successfully",
    data: newUser,
  });
});

// update all fields - PUT method
app.put("/AllUpdateUser/:id", (request, response) => {
  const UserId = parseInt(request.params.id);
  const { name, city, email } = request.body;
  const Index = users.findIndex((u) => u.id === UserId);

  if (Index === -1) {
    return response.status(404).json({
      message: "user not found",
    });
  }
  users[Index] = {
    id: UserId,
    name,
    city,
    email,
  };
  response.status(201).json({
    message: "user updated successfully",
    data: users[Index],
  });
});

// update specific fields - patch method
app.patch("/UserUpdate/:id", (request, response) => {
  const UserId = parseInt(request.params.id);
  const user = users.find((u) => u.id === UserId);
  if (!user) {
    return response.status(404).json({
      message: " user not found ",
    });
  }
  if (request.body.name) {
    user.name = request.body.name;
  }
  if (request.body.city) {
    user.city = request.body.city;
  }
  if (request.body.email) {
    user.email = request.body.email;
  }
  response.status(201).json({
    message: " user updated successfully ",
    data: user,
  });
});

//  delete -Delete method
app.delete("/deleteUser/:id", (request, response) => {
  const UserId = parseInt(request.params.id);
  const index = users.findIndex((u) => u.id === UserId);

  if (index === -1) {
    return response.status(404).json({
      message: " user not found",
    });
  }
  const usertDelete = users.splice(index, 1);
  response.status(200).json({
    message: " user Deleted successfully ",
    delete: usertDelete,
  });
});

//server running
app.listen(4000, () => {
  console.log(" Server is running ");
});
