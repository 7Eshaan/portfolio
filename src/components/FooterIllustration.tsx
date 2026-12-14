import { Dither } from "@/components/ui/dither";
import { portfolioData } from "@/lib/portfolio";
import { BackToTop } from "./BackToTop";

const BLACK_HOLE_SHADER = `
float field(vec2 uv, float t) {
  float minDim = max(min(uSize.x, uSize.y), 1.0);
  vec2 q = (uv - vec2(0.5, 0.46)) * uSize / (minDim * 0.46);

  float tilt = -0.14 + 0.03 * sin(t * 0.18);
  float ct = cos(tilt);
  float st = sin(tilt);
  vec2 p = vec2(q.x * ct - q.y * st, q.x * st + q.y * ct);

  float r = length(p);
  float shadow = ss(0.24, 0.295, r);

  float pAng = r > 0.0001 ? atan(p.y, p.x) : 0.0;
  float photon = exp(-pow((r - 0.295) / 0.022, 2.0)) * (0.85 + 0.25 * sin(pAng * 2.0 - t * 0.9));

  vec2 haloCoord = vec2(cos(pAng - t * 0.42), sin(pAng - t * 0.42)) * (0.9 + r * 2.4);
  float haloRing = exp(-pow((r - 0.37) / 0.095, 2.0));
  float haloNoise = fbm(haloCoord + vec2(0.0, t * 0.12));
  float arch = (0.35 + 0.65 * pow(abs(sin(pAng)), 0.7)) * haloRing * (0.55 + 0.70 * haloNoise);

  vec2 d = vec2(p.x, p.y / 0.21);
  float dr = length(d);
  float dAng = dr > 0.0001 ? atan(d.y, d.x) : 0.0;
  float spin = t * 0.55 + 1.8 / max(dr, 0.28);
  vec2 swirl = vec2(cos(dAng + spin), sin(dAng + spin)) * (0.8 + dr * 1.5);

  float filaments = fbm(swirl + vec2(t * 0.08, -t * 0.06));
  float wisps = fbm(swirl * 2.3 - vec2(t * 0.22, 0.0));
  float diskBand = ss(0.32, 0.46, dr) * exp(-max(dr - 0.48, 0.0) * 1.1);
  float doppler = 0.72 + 0.38 * clamp(-p.x / max(r, 0.2), -1.0, 1.0);
  float disk = diskBand * (0.32 + 0.92 * ss(0.22, 0.78, filaments) + 0.35 * wisps) * doppler;

  float frontMask = ss(0.06, -0.05, p.y);
  float behindShadow = mix(shadow, 1.0, frontMask);

  float dust = fbm(q * 2.4 + vec2(t * 0.04, -t * 0.03)) * exp(-r * 0.85) * 0.22 * shadow;
  float edgeFade = ss(0.0, 0.12, uv.x) * ss(1.0, 0.88, uv.x) * ss(1.0, 0.82, uv.y) * ss(0.0, 0.06, uv.y);

  float total = ((photon + arch) * shadow + disk * behindShadow + dust) * edgeFade;
  return clamp(total, 0.0, 1.0);
}`;

// Ordered-dither gravitational accretion vortex (Magic UI Dither + custom GLSL).
// Colours resolve through the site's theme variables on dark/light switch.
export function FooterIllustration() {
  return (
    <footer className="footer-stage">
      <div className="footer-dither" aria-hidden="true">
        <Dither
          shader={BLACK_HOLE_SHADER}
          colors={["var(--muted)", "var(--dim)", "var(--ink)"]}
          matrix={4}
          dotSize={2}
          intensity={1.15}
          speed={0.85}
          fps={45}
          interactive
        />
      </div>

      <div className="footer-colophon">
        <div className="footer-colophon-inner">
          <p className="footer-copyright">{portfolioData.contact.copyright}</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
