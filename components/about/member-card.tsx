import Image from "next/image";
import { Link } from "@/i18n/navigation";
import Twitter from "../icons/social/twitter";
import Instagram from "../icons/social/instagram";
import LinkedIn from "../icons/social/linkedin";
import { getTranslations } from "next-intl/server";

type MemberCardType = {
  image: string;
  name: string;
  position: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
};

async function MemberCard({ member }: { member: MemberCardType }) {
  const t = await getTranslations("about.members");

  return (
    <div>
      <div className="aspect-4/5 relative bg-product-card-bg">
        <Image
          className="object-cover object-top block"
          fill
          sizes="(max-width: 1024px) 33vw, (max-width: 768px) 66vw, 100vw"
          src={member.image}
          alt={member.name}
        />
      </div>
      <div className=" space-y-4 mt-6">
        <h3 className="text-[32px] font-medium mb-0">{member.name}</h3>
        <p className="text-primary/55 mb-5">{t(member.position)}</p>
        <div className="flex gap-4 mt-4">
          {member.socialLinks.twitter && (
            <Link href={member.socialLinks.twitter} rel="noopener noreferrer">
              <Twitter className="text-primary size-3.5" />
              <span className="sr-only">Twitter</span>
            </Link>
          )}
          {member.socialLinks.instagram && (
            <Link href={member.socialLinks.instagram} rel="noopener noreferrer">
              <Instagram className="text-primary size-3.5" />
              <span className="sr-only">Instagram</span>
            </Link>
          )}
          {member.socialLinks.linkedin && (
            <Link href={member.socialLinks.linkedin} rel="noopener noreferrer">
              <LinkedIn className="text-primary size-3.5" />
              <span className="sr-only">LinkedIn</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default MemberCard;
