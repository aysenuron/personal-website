import { redirect } from "next/navigation";

// The archive now lives on the home page, under "All".
export default function Archive() {
  redirect("/");
}
