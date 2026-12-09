import { Dither } from "@/components/ui/dither";

// Ordered-dither aurora field (Magic UI). Colours resolve through the site's
// theme variables, so the dots flip between light and dark automatically.
export function FooterIllustration() {
  return (
    <div className="footer-illustration" aria-hidden="true">
      <div className="footer-dither">
        <Dither
          pattern="aurora"
          colors={["var(--muted)", "var(--dim)", "var(--ink)"]}
          intensity={1.15}
        />
      </div>
    </div>
  );
}
