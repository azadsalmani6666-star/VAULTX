import { supabase } from "../supabase/supabase";

// ==========================
// Upload File
// ==========================

export const uploadFile = async (file) => {
  const fileName = `${Date.now()}-${file.name}`;

  const { error } = await supabase.storage
    .from("vaultx-files")
    .upload(fileName, file);

  if (error) {
    console.error(error);
    throw error;
  }

  const { data: publicUrlData } = supabase.storage
    .from("vaultx-files")
    .getPublicUrl(fileName);

  console.log("Supabase URL:", publicUrlData.publicUrl);

  return {
    fileName,
    fileUrl: publicUrlData.publicUrl,
  };
};

// ==========================
// Delete File
// ==========================

export const deleteFile = async (fileName) => {
  const { error } = await supabase.storage
    .from("vaultx-files")
    .remove([fileName]);

  if (error) {
    console.error(error);
    throw error;
  }
};