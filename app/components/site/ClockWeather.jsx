"use client";

import { useEffect, useState } from "react";

const TZ = "Europe/Riga";
// Kuldīga, Latvia
const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=56.968&longitude=21.97&current=temperature_2m,weather_code&timezone=Europe%2FRiga";

function now() {
  const d = new Date();
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(d);
  let zone = "EET";
  try {
    const off = new Intl.DateTimeFormat("en-US", { timeZone: TZ, timeZoneName: "shortOffset" })
      .formatToParts(d)
      .find((p) => p.type === "timeZoneName")?.value;
    if (off === "GMT+3") zone = "EEST";
  } catch {}
  return `${time} ${zone}`;
}

// WMO weather codes, grouped.
function describe(code) {
  if (code === 0) return ["clear", "sun"];
  if (code <= 2) return ["partly cloudy", "cloud"];
  if (code === 3) return ["overcast", "cloud"];
  if (code === 45 || code === 48) return ["fog", "fog"];
  if (code >= 51 && code <= 57) return ["drizzle", "rain"];
  if (code >= 61 && code <= 67) return ["rain", "rain"];
  if (code >= 71 && code <= 77) return ["snow", "snow"];
  if (code >= 80 && code <= 82) return ["showers", "rain"];
  if (code === 85 || code === 86) return ["snow showers", "snow"];
  if (code >= 95) return ["thunderstorm", "storm"];
  return ["", "cloud"];
}

const CLOUD = "M7 13h14a4 4 0 0 0 0-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 13z";

function Icon({ kind }) {
  const common = {
    width: 34,
    height: 24,
    viewBox: "0 0 28 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.3,
    "aria-hidden": true,
  };
  if (kind === "sun")
    return (
      <svg {...common}>
        <circle cx="14" cy="10" r="4" />
        <path d="M14 1.5v2M14 16.5v2M5.5 10h2M20.5 10h2M8 4l1.4 1.4M18.6 14.6 20 16M8 16l1.4-1.4M18.6 5.4 20 4" />
      </svg>
    );
  if (kind === "fog")
    return (
      <svg {...common}>
        <path d={CLOUD} />
        <path d="M5 16h18M8 18.5h12" />
      </svg>
    );
  if (kind === "rain")
    return (
      <svg {...common}>
        <path d={CLOUD} />
        <path d="M10 15.5l-1 3M15 15.5l-1 3M20 15.5l-1 3" />
      </svg>
    );
  if (kind === "snow")
    return (
      <svg {...common}>
        <path d={CLOUD} />
        <path d="M10 16.5v.1M15 18v.1M20 16.5v.1" />
      </svg>
    );
  if (kind === "storm")
    return (
      <svg {...common}>
        <path d={CLOUD} />
        <path d="M15 13.5l-2 3h3l-2 3" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d={CLOUD} />
    </svg>
  );
}

export default function ClockWeather() {
  const [time, setTime] = useState("");
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    setTime(now());
    const t = setInterval(() => setTime(now()), 1000);
    fetch(WEATHER_URL)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d?.current) return;
        const [label, kind] = describe(d.current.weather_code);
        setWeather({ temp: Math.round(d.current.temperature_2m), label, kind });
      })
      .catch(() => {});
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex items-center gap-3">
      <Icon kind={weather?.kind || "cloud"} />
      <span>
        Kuldīga · <span suppressHydrationWarning>{time || "--:--:-- EET"}</span>
        <br />
        {weather ? `${weather.temp}°C${weather.label ? `, ${weather.label}` : ""}` : " "}
      </span>
    </div>
  );
}
