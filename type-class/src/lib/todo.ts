import { Todo } from "../domain/todo";
import { supabase } from "../util/supabase"

export const GetAllTodo = async ():Promise<Todo[]> => {
    const respons = await supabase.from("todo").select("*");
    if(respons.error){
        throw new Error(respons.error.message);
    }

    const todos = respons.data.map((todo) => {
        return Todo.newTodo(todo.id, todo.title, todo.done, todo.created_at);
    })

    return todos;
}