import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jpyesjeswwytscifhupo.supabase.co";

const supabaseKey =
  "sb_publishable_6MOUs67YVycSlu2trsuS5Q_-WNl_Pud";

export const supabase = createClient(supabaseUrl, supabaseKey);