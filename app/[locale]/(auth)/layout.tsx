import { getMeAction } from "@/actions/auth";
import { SiteFooter } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/header/header";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getMeAction();
  if (user.success) redirect("/"); // Redirect to home page if user is already logged in

  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
