import MemberCard from "./member-card";

const members = [
  {
    image: "/images/about/tom.png",
    name: "Tom Cruise",
    position: "tom.position",
    socialLinks: {
      twitter: "#",
      linkedin: "#",
      instagram: "#",
    },
  },
  {
    image: "/images/about/emma.png",
    name: "Emma Watson",
    position: "emma.position",
    socialLinks: {
      twitter: "#",
      linkedin: "#",
      instagram: "#",
    },
  },
  {
    image: "/images/about/will.png",
    name: "Will Smith",
    position: "will.position",
    socialLinks: {
      twitter: "#",
      linkedin: "#",
      instagram: "#",
    },
  },
];

function Members() {
  return (
    <div className="container my-30 grid gap-7.5 md:grid-cols-2 lg:grid-cols-3">
      {members.map((member, index) => (
        <MemberCard key={`member-${index}`} member={member} />
      ))}
    </div>
  );
}

export default Members;
