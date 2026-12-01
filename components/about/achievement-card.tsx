import { getTranslations } from "next-intl/server";

type AchievementCardType = {
  icon: React.ReactNode;
  title: string;
  desc: string;
};

async function AchievementCard({
  achievement,
}: {
  achievement: AchievementCardType;
}) {
  const t = await getTranslations("about");
  return (
    <article
      className={`group min-w-37.5 duration-150 transition-colors flex flex-col items-center justify-center gap-5 rounded-md border border-[#0000004d] hover:bg-secondary hover:text-white hover:border-secondary p-6 text-center`}
    >
      <div className="mb-4 rounded-full bg-[#363738]/30 p-3">
        <div className="group-hover:first:text-primary size-15 rounded-full bg-primary duration-150 group-hover:bg-white flex items-center justify-center">
          {achievement.icon}
        </div>
      </div>
      <h3 className="font-bold text-[32px]">{achievement.title}</h3>
      <span className="text-lg font-medium">{t(`achievements.${achievement.desc}`)}</span>
    </article>
  );
}

export default AchievementCard;
