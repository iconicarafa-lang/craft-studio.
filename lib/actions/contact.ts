"use server";

import { createClient } from "@/lib/supabase/server";

export async function submitContactForm(formData: FormData): Promise<{
  success: boolean;
  error?: string;
}> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const message = formData.get("message") as string;

  if (!name || !message) {
    return { success: false, error: "Name and message are required." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").insert({
    name,
    email,
    phone,
    message,
  });

  if (error) {
    return { success: false, error: "Failed to send message. Please try again." };
  }

  return { success: true };
}
