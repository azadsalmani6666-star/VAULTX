import { supabase } from "../supabase/supabase";

export const uploadProfilePhoto = async (file) => {
  const fileName = `${Date.now()}-${file.name}`;

  const { error } = await supabase.storage
    .from("vaultx-profile")
    .upload(fileName, file);

  if (error) {
    console.error(error);
    throw error;
  }

  const { data } = supabase.storage
    .from("vaultx-profile")
    .getPublicUrl(fileName);

  return data.publicUrl;
};