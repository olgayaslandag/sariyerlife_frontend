import { InstagramIcon, FacebookIcon, YoutubeIcon } from "./BrandIcons";
import { Sun } from "lucide-react";
import { fetchWeather } from "@/lib/backend";

export const revalidate = 300;

function formatTurkishDate(date: Date): string {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      weekday: "long",
    }).format(date);
  } catch {
    return "1 Aralık 2026 Salı";
  }
}

export default async function UtilityBar() {
  const today = formatTurkishDate(new Date());
  const weather = await fetchWeather();
  const tempLabel = weather ? `${Math.round((weather.today.tempMin + weather.today.tempMax) / 2)}°C` : "—";
  const icon = weather?.today.icon || null;

  return (
    <div className="utility animate-slide-down" role="region" aria-label="Site üst bilgisi">
      <div className="container utility-inner">
        <div className="utility-left" aria-hidden="true" title={weather ? weather.today.condition : undefined}>
          {icon ? (
            <span className="utility-icon" aria-hidden="true">{icon}</span>
          ) : (
            <Sun size={14} className="utility-icon" aria-hidden="true" />
          )} {tempLabel}
        </div>
        <span className="utility-location">{weather?.district ?? "Sarıyer, İstanbul"}</span>
        <time className="utility-date" dateTime={new Date().toISOString()}>{today}</time>
        <nav className="utility-right" aria-label="Hızlı bağlantılar">
          <a href="#about">Hakkımızda</a>
          <a href="#contact">İletişim</a>
          <a href="https://instagram.com/sariyerlife_" target="_blank" rel="noopener" aria-label="Instagram">
            <InstagramIcon size={16} />
          </a>
          <a href="https://facebook.com/sariyerlife" target="_blank" rel="noopener" aria-label="Facebook">
            <FacebookIcon size={16} />
          </a>
          <a href="https://youtube.com/@sariyerlife" target="_blank" rel="noopener" aria-label="YouTube">
            <YoutubeIcon size={16} />
          </a>
        </nav>
      </div>
    </div>
  );
}
