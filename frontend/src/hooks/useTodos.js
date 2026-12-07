import { useState, useEffect, useCallback } from "react";
import { getTodos, createTodo, updateTodo, deleteTodo } from "../api/todoApi";

const getMessage = (err, fallback) => err.response?.data?.message || fallback;

const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await getTodos();
      setTodos(response.data.data);
    } catch (err) {
      setError(getMessage(err, "Failed to fetch todos"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (title) => {
    try {
      setError(null);
      const response = await createTodo({ title });
      setTodos((prev) => [response.data.data, ...prev]);
      return true;
    } catch (err) {
      setError(getMessage(err, "Failed to add todo"));
      return false;
    }
  };

  const editTodo = async (id, data) => {
    try {
      setError(null);
      const response = await updateTodo(id, data);
      setTodos((prev) =>
        prev.map((todo) => (todo._id === id ? response.data.data : todo)),
      );
      return true;
    } catch (err) {
      setError(getMessage(err, "Failed to update todo"));
      return false;
    }
  };

  const removeTodo = async (id) => {
    try {
      setError(null);
      await deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo._id !== id));
    } catch (err) {
      setError(getMessage(err, "Failed to delete todo"));
    }
  };

  return { todos, loading, error, addTodo, editTodo, removeTodo };
};

export default useTodos;
