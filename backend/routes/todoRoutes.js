const express = require("express");
const{
    createTodo,
    getTodos,
    getTodoById,
    updateTodo,
    deleteTodo,

} = require("../controllers/todoController");

const router = express.Router();

/**
 * Route: /api/todos
 * Method: POST
 * Description: Create a new todo
 */
router.post("/", createTodo);

/**
 * Route: /api/todos
 * Method: GET
 * Description: Get all todos
 */
router.get("/", getTodos);

/**
 * Route: /api/todos/:id
 * Method: GET
 * Description: Get a todo by ID
 */
router.get("/:id", getTodoById);

/**
 * Route: /api/todos/:id
 * Method: PUT
 * Description: Update a todo by ID
 */
router.put("/:id", updateTodo);

/**
 * Route: /api/todos/:id
 * Method: DELETE
 * Description: Delete a todo by ID
 */
router.delete("/:id", deleteTodo);

module.exports = router;