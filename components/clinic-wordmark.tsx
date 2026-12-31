import Image from "next/image";
import aureliaLogo from "@/public/images/aurelia-logo.png";

export function ClinicWordmark({ eager = false }: { eager?: boolean }) {
  return <Image className="brand-logo" src={aureliaLogo} alt="Aurelia Clinic" loading={eager ? "eager" : "lazy"} />;
}
