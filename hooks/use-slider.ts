import { useEffect, useState } from "react";

function useSlider({
  length,
  interval = 4000,
}: {
  length: number;
  interval?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (length <= 1) {
      return;
    }

    const intervalId = setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % length);
    }, interval);

    return () => clearInterval(intervalId);
  }, [length, interval]);
  return [activeIndex, setActiveIndex] as const;
}

export default useSlider;
