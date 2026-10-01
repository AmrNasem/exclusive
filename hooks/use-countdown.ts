import { useEffect, useState } from "react";
import { useTranslations } from "use-intl";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const PLACEHOLDER_TIME: TimeLeft = {
  days: 2,
  hours: 14,
  minutes: 35,
  seconds: 52,
};

function calculateTimeLeft(endDate: Date): TimeLeft | null {
  const difference = endDate.getTime() - Date.now();

  if (difference <= 0) return null;

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

const initialEndDate = new Date(new Date().getTime() + 2.5 * 24 * 3600 * 1000);

function useCountDown(endDate = initialEndDate) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    endDate
      ? (calculateTimeLeft(endDate) ?? PLACEHOLDER_TIME)
      : PLACEHOLDER_TIME,
  );
  const t = useTranslations("home.banner.countdown");

  useEffect(() => {
    if (!endDate) return;

    const tick = () => {
      const next = calculateTimeLeft(endDate);
      setTimeLeft(next ?? PLACEHOLDER_TIME);
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [endDate]);

  const units = [
    { label: t("days"), value: timeLeft.days },
    { label: t("hours"), value: timeLeft.hours },
    { label: t("minutes"), value: timeLeft.minutes },
    { label: t("seconds"), value: timeLeft.seconds },
  ];
  return units;
}

export default useCountDown;
