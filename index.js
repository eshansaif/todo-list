const express = require("express");
const mongoose = require("mongoose");
const {
  createTodoListController,
  getTodoListController,
  updateTodoListController,
  deleteTodoListController,
} = require("./controller/todoListController");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, I m root of this server");
});

app.get("/todo-list", getTodoListController);
app.post("/todo-list", createTodoListController);
app.put("/todo-list/:id", updateTodoListController);
app.delete("/todo-list/:id", deleteTodoListController);

async function connectDB() {
  try {
    await mongoose.connect(
      "mongodb+srv://eshansaif1234_db_user:xJ2Vse39D5a8hSxo@cluster0.qjfw9il.mongodb.net/hello_db"
    );

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
  }
}

connectDB();

app.listen(process.env.PORT || 3000, () => {
  console.log("Server is running on port 4000");
});
