import { getMeAction } from "@/actions/auth";
import { redirect } from "next/navigation";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getMeAction();
  if (user.success) redirect("/"); // Redirect to home page if user is already logged in
  return children;
}
