import ContactBreadCrumb from "@/components/contact/contact-breadcrumb";
import ContactForm from "@/components/contact/contact-form";
import ContactInfo from "@/components/contact/contact-info";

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
