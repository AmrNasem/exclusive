import ContactForm from "@/components/contact/contact-form";
import ContactInfo from "@/components/contact/contact-info";
import { getTranslations } from "next-intl/server";

export default async function LocaleContactPage() {
  const t = await getTranslations("contact");

  return (
    <div className="container my-10">
      <div className="flex flex-col lg:grid grid-cols-3 gap-10">
        <ContactInfo />
        <ContactForm className="col-span-2" />
      </div>
    </div>
  );
}
