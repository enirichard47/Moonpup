import { useState, useEffect } from "react";

export function useCountdown() {
  const [time, setTime] = useState({
    days: 5,
    hours: 12,
    minutes: 34,
    seconds: 56
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prevTime => {
        let { days, hours, minutes, seconds } = prevTime;
        
        seconds--;
        
        if (seconds < 0) {
          seconds = 59;
          minutes--;
          
          if (minutes < 0) {
            minutes = 59;
            hours--;
            
            if (hours < 0) {
              hours = 23;
              days--;
              
              if (days < 0) {
                // Reset to initial values when countdown reaches zero
                return { days: 5, hours: 12, minutes: 34, seconds: 56 };
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return time;
}
