import { redirect } from "next/navigation";
import { pagePath } from "@/lib/site-config";

// This project contains one landing page; the home route forwards to it.
export default function Home() {
  redirect(pagePath);
}
