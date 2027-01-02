import { render, screen } from "@testing-library/react";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import App from "../App";
import { Todo } from "../domain/todo";

const mockTodos = jest.fn().mockResolvedValue([
    new Todo("1", "Todo 1", false, "2024-06-01T00:00:00Z"),
    new Todo("2", "Todo 2", true, "2024-06-01T00:00:00Z"),
    new Todo("3", "Todo 3", false, "2024-06-01T00:00:00Z"),
    new Todo("4", "Todo 4", true, "2024-06-01T00:00:00Z"),
]);

jest.mock("../lib/todo", () => ({
    GetAllTodo: () => mockTodos(),
}));

describe("App", () => {
    test("タイトルがある", async () => {
        render(
            <ChakraProvider value={defaultSystem}>
                <App />
            </ChakraProvider>
        );
        const title = await screen.findByTestId("title");

        expect(title).toBeInTheDocument();
    })

    test("Todoが4つ表示される", async () => {
        render(
            <ChakraProvider value={defaultSystem}>
                <App />
            </ChakraProvider>
        );
        const todos = await screen.findByTestId("table");
        const rows = todos.querySelectorAll("tr");
        expect(rows.length).toBe(5); // ヘッダー行を含むため、5行になる
    })
})
