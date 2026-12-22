import { redirect } from "next/navigation";

// Toys was renamed to Play.
export default function Toys() {
  redirect("/play");
}
