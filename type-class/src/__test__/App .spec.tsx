import { render, screen } from "@testing-library/react";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import App from "../App";

// Supabase につながないように、データ取得の関数を偽物に置き換える
jest.mock("../lib/todo", () => ({
    GetAllTodo: jest.fn().mockResolvedValue([]),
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
})
