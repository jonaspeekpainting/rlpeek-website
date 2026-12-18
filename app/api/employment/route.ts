import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const YES_NO = new Set(["Yes", "No"]);

type EmploymentBody = {
  website?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  authorizedToWork?: string;
  hasTransportation?: string;
  hasReferences?: string;
  references?: string;
  comments?: string;
  language?: string;
};

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

async function postToAppsScript(payload: Record<string, string>): Promise<void> {
  const url = process.env.EMPLOYMENT_APPS_SCRIPT_URL;
  const secret = process.env.EMPLOYMENT_WEBHOOK_SECRET;
  if (!url || !secret) {
    throw new Error("Employment Apps Script is not configured");
  }

  const response = await fetch(url, {
    method: "POST",
    redirect: "follow",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ ...payload, secret }),
  });
  const text = await response.text();
  let data: { ok?: boolean; error?: string } = {};
  try {
    data = JSON.parse(text) as { ok?: boolean; error?: string };
  } catch {
    throw new Error(`Apps Script returned ${response.status}: ${text.slice(0, 200)}`);
  }
  if (!response.ok || data.ok === false) {
    throw new Error(data.error || `Apps Script ${response.status}`);
  }
}

export async function POST(request: Request) {
  let body: EmploymentBody;
  try {
    body = (await request.json()) as EmploymentBody;
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  if (str(body.website)) {
    return NextResponse.json({ message: "Submission received." });
  }

  const firstName = str(body.firstName);
  const lastName = str(body.lastName);
  const email = str(body.email);
  const phone = str(body.phone);
  const authorizedToWork = str(body.authorizedToWork);
  const hasTransportation = str(body.hasTransportation);
  const hasReferences = str(body.hasReferences);
  const references = str(body.references);
  const comments = str(body.comments);
  const language = str(body.language) === "Español" ? "Español" : "English";

  if (!firstName || !lastName || !email || !phone) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  if (!YES_NO.has(authorizedToWork) || !YES_NO.has(hasTransportation) || !YES_NO.has(hasReferences)) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  const submittedAt = new Date().toLocaleString("en-US", {
    timeZone: "America/Denver",
    dateStyle: "short",
    timeStyle: "short",
  });

  try {
    await postToAppsScript({
      submittedAt,
      language,
      firstName,
      lastName,
      email,
      phone,
      authorizedToWork,
      hasTransportation,
      hasReferences,
      references,
      comments,
      website: "",
    });
  } catch (err) {
    console.error("Employment Apps Script failed:", err);
    return NextResponse.json(
      { error: "Failed to submit form. Please try again or contact us by phone." },
      { status: 500 }
    );
  }

  return NextResponse.json({ message: "Submission received." });
}
