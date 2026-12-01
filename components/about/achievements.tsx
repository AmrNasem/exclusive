import AchievementCard from "@/components/about/achievement-card";
import DollarIcon from "@/components/icons/about/dollar";
import Present from "@/components/icons/about/present";
import PurseIcon from "@/components/icons/about/purse";
import Shop from "@/components/icons/about/shop";

const achievements = [
  {
    icon: <Shop className="text-white group-hover:text-primary" />,
    title: "10.5k",
    desc: "shop",
  },
  {
    icon: <DollarIcon className="text-white group-hover:text-primary" />,
    title: "33k",
    desc: "dollar",
  },
  {
    icon: <Present className="text-white group-hover:text-primary" />,
    title: "45.5k",
    desc: "present",
  },
  {
    icon: <PurseIcon className="text-white group-hover:text-primary" />,
    title: "25k",
    desc: "purse",
  },
];

function Achievements() {
  return (
    <div className="container my-25 grid gap-7.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {achievements.map((achievement, index) => (
        <AchievementCard key={index} achievement={achievement} />
      ))}
    </div>
  );
}

export default Achievements;
