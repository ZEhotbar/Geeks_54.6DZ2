import { create } from "zustand";
import axios from "axios";

export const useTodoStore = create((set) => ({
    todos: [],
    loading: false,

    fetchTodos: async () => {
        set({ loading: true });

        const response = await axios.get(
            "https://jsonplaceholder.typicode.com/users"
        );

        // делаем users -> todos
        const todos = response.data.map((user) => ({
            id: user.id,
            title: user.name,
            completed: false,
        }));

        set({ todos, loading: false });
    },

    toggleTodo: (id) =>
        set((state) => ({
            todos: state.todos.map((todo) =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            ),
        })),
}));
