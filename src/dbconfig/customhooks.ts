
import supabase from "./db"

export const usefetch = async (tableName: string)=> {
    

    const {error,data } = await supabase.from(tableName).select("*")
    return {
        error,
        data
    }
    }
