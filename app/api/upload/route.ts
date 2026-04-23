import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  // Verify user is authenticated
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file") as File;
  const productSlug = formData.get("productSlug") as string;

  if (!file || !productSlug) {
    return NextResponse.json(
      { error: "File and productSlug are required" },
      { status: 400 }
    );
  }

  const ext = file.name.split(".").pop() || "webp";
  const timestamp = Date.now();
  const path = `${productSlug}/${timestamp}.${ext}`;

  const { error } = await supabase.storage
    .from("products")
    .upload(path, file, {
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ path }, { status: 200 });
}
