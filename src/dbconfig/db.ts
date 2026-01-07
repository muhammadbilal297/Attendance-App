import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://axgcahoakysugkpqvhno.supabase.co";
const supabaseKey = "sb_publishable_2pOi8i766OIO_zuPCklwVg_PxF3NTcq";

const supabase = createClient(supabaseUrl, supabaseKey);
export default supabase;
