import { createClient } from "@supabase/supabase-js";

type WaitlistEntry = {
  first_name: string;
  last_name: string;
  email_address: string;
};

function isWaitlistEntry(value: unknown): value is WaitlistEntry {
  if (typeof value !== "object" || value === null) return false;

  const entry = value as Record<string, unknown>;

  return (
    typeof entry.first_name === "string" &&
    entry.first_name.trim().length > 0 &&
    entry.first_name.trim().length <= 80 &&
    typeof entry.last_name === "string" &&
    entry.last_name.trim().length > 0 &&
    entry.last_name.trim().length <= 80 &&
    typeof entry.email_address === "string" &&
    entry.email_address.trim().length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email_address.trim())
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Please check the form and try again." }, { status: 400 });
  }

  if (!isWaitlistEntry(body)) {
    return Response.json(
      { message: "Enter your first name, last name and a valid email address." },
      { status: 400 },
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return Response.json(
      { message: "Waitlist signup is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { error } = await supabase.from("waitlist_signups").insert({
    first_name: body.first_name.trim(),
    last_name: body.last_name.trim(),
    email_address: body.email_address.trim().toLowerCase(),
  });

  if (error?.code === "23505") {
    return Response.json({ message: "That email address is already on the list." }, { status: 409 });
  }

  if (error) {
    return Response.json(
      { message: "We couldn't add you just now. Please try again." },
      { status: 500 },
    );
  }

  return Response.json({ message: "You're on the list." }, { status: 201 });
}