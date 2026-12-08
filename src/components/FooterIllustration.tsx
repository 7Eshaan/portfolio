import Image from "next/image";

export function FooterIllustration() {
  return (
    <div className="footer-illustration" aria-hidden="true">
      <div className="footer-illustration-stage">
        <Image
          src="/footer-light.png"
          alt=""
          width={2048}
          height={828}
          unoptimized
          className="footer-art-img block dark:hidden"
        />
        <Image
          src="/footer-dark.png"
          alt=""
          width={2048}
          height={828}
          unoptimized
          className="footer-art-img hidden dark:block"
        />
      </div>
    </div>
  );
}
