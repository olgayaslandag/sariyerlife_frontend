import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faXTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

export default function SiteFooter() {
  return (
    <footer id="about">
      <div className="container footer-grid">
        <div className="footer-brand footer-logo">
          <Image
            src="/img/logo-main.png"
            alt="Sarıyer Life - Hayatın İçinden Sarıyer"
            width={200}
            height={28}
          />
          <small>Hayatın İçinden Sarıyer</small>
          <p>
            Tarabya’dan Kilyos’a; Maslak’tan Ayazağa’ya, Yeniköy’den Garipçe’ye…
            Sarıyer’e dair ne varsa bu sayfada. Duymak ve öğrenmek isteyeceğiniz
            haberleri sizin için derliyoruz.
          </p>
        </div>
        <div>
          <h4>Hızlı Erişim</h4>
          <Link href="#top">Ana Sayfa</Link>
          <Link href="#news">Haberler</Link>
          <Link href="#discover">Sarıyer’i Keşfet</Link>
          <Link href="#events">Etkinlikler</Link>
        </div>
        <div>
          <h4>Sarıyer Life</h4>
          <Link href="#about">Hakkımızda</Link>
          <Link href="#contact">İletişim</Link>
          <Link href="#about">Gizlilik Politikası</Link>
          <Link href="#about">Kullanım Şartları</Link>
        </div>
        <div className="col-12 col-sm text-end" id="contact">
          <h4 className="h6">İletişim</h4>
          <ul className="list-unstyled">
            <li>Burak Akay</li>
            <li>Iletisim@sariyerlife.com</li>
          </ul>
          <div className="socials" aria-label="Sosyal medya">
            <Link href="#about" aria-label="Instagram">
              <FontAwesomeIcon icon={faInstagram} />
            </Link>
            <Link href="#about" aria-label="Facebook">
              <FontAwesomeIcon icon={faFacebookF} />
            </Link>
            <Link href="#about" aria-label="YouTube">
              <FontAwesomeIcon icon={faYoutube} />
            </Link>
            <Link href="#about" aria-label="X">
              <FontAwesomeIcon icon={faXTwitter} />
            </Link>
          </div>
        </div>
      </div>
      <div className="container copyright">
        <span>© 2026 Sarıyer Life. Tüm hakları saklıdır.</span>
        <span>Sarıyer, her mevsim başka güzel...</span>
      </div>
    </footer>
  );
}
