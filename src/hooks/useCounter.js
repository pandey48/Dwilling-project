import { useEffect, useState } from "react";

const useCounter = (end, start) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startVal = 0;
    const duration = 2000;
    const step = end / (duration / 16);

    const interval = setInterval(() => {
      startVal += step;

      if (startVal >= end) {
        setValue(end);
        clearInterval(interval);
      } else {
        setValue(startVal);
      }
    }, 16);

    return () => clearInterval(interval);
  }, [end, start]);

  return value;
};

export default useCounter;