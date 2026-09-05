import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { faSun } from "@fortawesome/free-solid-svg-icons";

function formatTurkishDate(date: Date): string {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      weekday: "long",
    }).format(date);
  } catch {
    return "3 Eylül 2026, Çarşamba";
  }
}

export default function UtilityBar() {
  const today = formatTurkishDate(new Date());
  return (
    <div className="utility">
      <div className="container utility-inner">
        <span>
          <FontAwesomeIcon icon={faSun} /> &nbsp;24°C
        </span>
        <span>Sarıyer, İstanbul</span>
        <span>{today}</span>
        <div className="utility-right">
          <a href="#about">Hakkımızda</a>
          <a href="#contact">İletişim</a>
          <a href="#about" aria-label="Instagram">
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a href="#about" aria-label="Facebook">
            <FontAwesomeIcon icon={faFacebookF} />
          </a>
          <a href="#about" aria-label="YouTube">
            <FontAwesomeIcon icon={faYoutube} />
          </a>
        </div>
      </div>
    </div>
  );
}
