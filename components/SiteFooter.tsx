import Image from "next/image";
import Link from "next/link";
import { InstagramIcon, FacebookIcon, YoutubeIcon, XIcon } from "./BrandIcons";

export default function SiteFooter() {
  return (
    <footer id="about" className="animate-on-scroll">
      {/* Bootstrap grid: 4 + 2 + 2 + 4 = 12 */}
      <div className="container">
        <div className="footer-grid row g-4 pb-5 animate-stagger">
        <div className="col-12 col-lg-4 footer-brand footer-logo animate-slide-left">
<Image
              src="/images/logo-main.png"
              alt="Sarıyer Life - Hayatın İçinden Sarıyer"
              width={200}
              height={28}
              style={{ width: "100%", height: "auto" }}
            />
          <small>Hayatın İçinden Sarıyer</small>
          <p>
            Tarabya'dan Kilyos'a; Maslak'tan Ayazağa'ya, Yeniköy'den Garipçe'ye…
            Sarıyer'e dair ne varsa bu sayfada. Duymak ve öğrenmek isteyeceğiniz
            haberleri sizin için derliyoruz.
          </p>
        </div>
        <div className="col-6 col-lg-2 animate-slide-up">
          <h4>Hızlı Erişim</h4>
          <Link href="#top">Ana Sayfa</Link>
          <Link href="/haberler">Haberler</Link>
          <Link href="#discover">Sarıyer'i Keşfet</Link>
          <Link href="#events">Etkinlikler</Link>
        </div>
        <div className="col-6 col-lg-2 animate-slide-up">
          <h4>Sarıyer Life</h4>
          <Link href="#about">Hakkımızda</Link>
          <Link href="#contact">İletişim</Link>
          <Link href="#about">Gizlilik Politikası</Link>
          <Link href="#about">Kullanım Şartları</Link>
        </div>
        <div className="col-12 col-lg-4 text-lg-end animate-slide-right" id="contact">
          <h4 className="h6">İletişim</h4>
          <ul className="list-unstyled">
            <li>Burak Akay</li>
            <li>Iletisim@sariyerlife.com</li>
          </ul>
          <div className="socials justify-content-lg-end" aria-label="Sosyal medya">
             <Link href="#about" aria-label="Instagram">
               <InstagramIcon size={16} />
             </Link>
             <Link href="#about" aria-label="Facebook">
               <FacebookIcon size={16} />
             </Link>
             <Link href="#about" aria-label="YouTube">
               <YoutubeIcon size={16} />
             </Link>
             <Link href="#about" aria-label="X">
               <XIcon size={16} />
             </Link>
          </div>
        </div>
        </div>
      </div>
      <div className="container copyright animate-fade">
        <span>© 2026 Sarıyer Life. Tüm hakları saklıdır.</span>
        <span>Sarıyer, her mevsim başka güzel...</span>
      </div>
    </footer>
  );
}
