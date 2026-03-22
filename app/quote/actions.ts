"use server";

import { redirect } from "next/navigation";

import { quoteCategories } from "@/lib/site-data";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitQuoteRequest(formData: FormData): Promise<void> {
  const name = String(formData.get("name") ?? "").trim();
  const companyName = String(formData.get("companyName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const request = String(formData.get("request") ?? "").trim();

  if (!name || !companyName || !email || !phone || !category || !request) {
    redirect("/quote?status=missing");
  }

  if (!emailPattern.test(email)) {
    redirect("/quote?status=invalid-email");
  }

  if (!quoteCategories.includes(category)) {
    redirect("/quote?status=invalid-category");
  }

  await new Promise((resolve) => setTimeout(resolve, 800));

  const params = new URLSearchParams({
    status: "success",
    category
  });

  redirect(`/quote?${params.toString()}`);
}

