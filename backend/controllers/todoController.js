const todoService = require("../services/todoServices");

// POST /api/todos
exports.createTodo = async (req, res) => {
  const { title, description, completed } = req.body || {};

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  const todo = await todoService.createTodo({ title, description, completed });

  res.status(201).json({
    success: true,
    message: "Todo created successfully",
    data: todo,
  });
};

// GET /api/todos
exports.getTodos = async (req, res) => {
  const todos = await todoService.getTodos();

  res.status(200).json({
    success: true,
    message: "Todos fetched successfully",
    data: todos,
  });
};

// GET /api/todos/:id
exports.getTodoById = async (req, res) => {
  const { id } = req.params;
  const todo = await todoService.getTodoById(id);

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Todo fetched successfully",
    data: todo,
  });
};

// PUT /api/todos/:id
exports.updateTodo = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  if (!data || Object.keys(data).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Please provide data to update",
    });
  }

  const todo = await todoService.updateTodo(id, data);

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Todo updated successfully",
    data: todo,
  });
};

// DELETE /api/todos/:id
exports.deleteTodo = async (req, res) => {
  const { id } = req.params;
  const todo = await todoService.deleteTodo(id);

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Todo deleted successfully",
  });
};