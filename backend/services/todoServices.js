const Todo = require('../models/Todo');

async function createTodo(data) {
  return Todo.create(data)
  };

async function getTodos() {
  return Todo.find().sort({ createdAt: -1 });
}

async function getTodoById(id) {
  return Todo.findById(id);
}

async function updateTodo(id, data) {
  return Todo.findByIdAndUpdate(id, data, { new: true, runValidators: true });
}

async function deleteTodo(id) {
  return Todo.findByIdAndDelete(id);
}

module.exports = {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo
};
