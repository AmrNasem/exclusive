import { getTranslations } from "next-intl/server";
import Delivery from "../icons/pros/delivery";
import HeadphoneIcon from "../icons/pros/headphone";
import ShieldTick from "../icons/pros/shield-tick";

async function ProsSection() {
  const t = await getTranslations("home.pros");
  const pros = [
    {
      icon: <Delivery />,
      title: t("fastDelivery.title"),
      description: t("fastDelivery.description"),
    },
    {
      icon: <HeadphoneIcon />,
      title: t("customerService.title"),
      description: t("customerService.description"),
    },
    {
      icon: <ShieldTick />,
      title: t("moneyBack.title"),
      description: t("moneyBack.description"),
    },
  ];
  return (
    <div className="container mt-40 mb-20">
      <div className="grid gap-22 lg:grid-cols-3 sm:grid-cols-2">
        {pros.map((pro, i) => (
          <div
            key={`${pro.title}-${i}`}
            className="flex gap-2 flex-col items-center"
          >
            <div className="mb-4 rounded-full bg-[#363738]/30 p-3">
              <div className="size-15 rounded-full bg-primary flex items-center justify-center">
                {pro.icon}
              </div>
            </div>
            <h4 className="text-primary font-semibold text-xl uppercase">
              {pro.title}
            </h4>
            <p className="text-primary text-sm">{pro.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProsSection;
