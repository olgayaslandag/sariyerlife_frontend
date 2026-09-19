import { InstagramIcon, FacebookIcon, YoutubeIcon } from "./BrandIcons";
import { Sun } from "lucide-react";

function formatTurkishDate(date: Date): string {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      weekday: "long",
    }).format(date);
  } catch {
    return "3 Eylül 2026, Cumartesi";
  }
}

export default function UtilityBar() {
  const today = formatTurkishDate(new Date());
  return (
    <div className="utility animate-slide-down" role="region" aria-label="Site üst bilgisi">
      <div className="container utility-inner animate-pair">
        <div className="utility-left animate-slide-left" aria-hidden="true">
          <Sun size={14} className="utility-icon" aria-hidden="true" /> 24°C
        </div>
        <span className="utility-location animate-slide-left">Sarıyer, İstanbul</span>
        <time className="utility-date animate-slide-left" dateTime={new Date().toISOString()}>{today}</time>
        <nav className="utility-right animate-slide-right" aria-label="Hızlı bağlantılar">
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