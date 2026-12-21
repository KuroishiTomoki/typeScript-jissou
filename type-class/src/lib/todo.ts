import { supabase } from "../util/supabase"

export const GetAllTodo = async () => {
    const respons = await supabase.from("todo").select("*");
    if(respons.error){
        throw new Error(respons.error.message);
    }

    console.log(respons.data);
}