"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";

const formatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true,
});

export default function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()));
    const initial = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 15000);
    return () => { clearTimeout(initial); clearInterval(timer); };
  }, []);
  return (
    <div className="local-time"><Clock3 size={16} aria-hidden="true" />
      Jammu, India <span>{time} IST</span>
    </div>
  );
}
