const Todo = require("../model/todoListSchema");

const createTodoListController = async (req, res) => {
  try {
    // const todoList = await Todo.find();
    // const { title } = req.body;
    const newTodo = req.body;
    await Todo.create(newTodo);
    res.status(201).send({
      status: "success",
      message: "Todo List create successfully",
      data: newTodo,
    });
  } catch (error) {
    res.status(500).send({
      message: "Error creating new todo",
      error: error.message,
    });
  }
};

const getTodoListController = async (req, res) => {
  try {
    const todoList = await Todo.find();
    res.status(200).json({
      message: "Today fetched Successfully",
      data: todoList,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching todo list",
      error: error.message,
    });
  }
};

const updateTodoListController = async (req, res) => {
  try {
    const todoListId = req.params.id;
    // console.log(todoListId);
    const todo = await Todo.findOne({ _id: todoListId });

    const { title, description, isCompleted, priority, dueDate } = req.body;

    console.log(isCompleted);

    const updateTodo = await Todo.findByIdAndUpdate(
      todoListId,
      {
        title: title || todo.title,
        description: description || todo.description,
        isCompleted:
          todo.isCompleted === isCompleted ? todo.isCompleted : isCompleted,
        priority: priority || todo.priority,
        dueDate: dueDate || todo.dueDate,
      },
      { new: true }
    );

    res.status(201).json({
      message: "Updated",
      data: updateTodo,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

const deleteTodoListController = async (req, res) => {
  try {
    const idToDelete = await Todo.findOne({ _id: req.params.id });
    if (!idToDelete) {
      res.status(404).json({
        message: "Todo id not found",
      });
    } else {
      await Todo.findByIdAndDelete(idToDelete);
      res.status(200).json({
        message: "Deleted Successfully",
      });
    }
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  createTodoListController,
  getTodoListController,
  updateTodoListController,
  deleteTodoListController,
};
