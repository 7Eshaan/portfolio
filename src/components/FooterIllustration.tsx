import { portfolioData } from "@/lib/portfolio";
import { AsciiCheers } from "./AsciiCheers";
import { BackToTop } from "./BackToTop";

export function FooterIllustration() {
  return (
    <footer className="footer-stage">
      <div className="footer-colophon">
        <div className="footer-colophon-inner">
          <p className="footer-copyright">{portfolioData.contact.copyright}</p>
          <BackToTop />
        </div>
      </div>
      <div className="footer-art">
        <AsciiCheers />
      </div>
    </footer>
  );
}
