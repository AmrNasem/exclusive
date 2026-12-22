import ContactBreadCrumb from "@/components/contact/contact-breadcrumb";
import ContactForm from "@/components/contact/contact-form";
import ContactInfo from "@/components/contact/contact-info";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return createPageMetadata({
    locale,
    path: "/contact",
    title: locale === "ar" ? "تواصل معنا" : "Contact Us",
    description:
      locale === "ar"
        ? "تواصل مع فريق Exclusive للدعم والمساعدة والاستفسارات."
        : "Contact the Exclusive team for support, help, and inquiries.",
  });
}

export default function LocaleContactPage() {
  return (
    <div className="container my-10">
      <ContactBreadCrumb />
      <div className="mt-15 mb-20 flex flex-col lg:grid grid-cols-3 gap-10">
        <ContactInfo />
        <ContactForm className="col-span-2" />
      </div>
    </div>
  );
}
