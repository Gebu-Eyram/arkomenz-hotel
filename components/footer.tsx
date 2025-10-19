import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="scroll-mt-32 p-4 font-sans sm:scroll-mt-40">
      <div className="bg-emerald-800 rounded-4xl">
        <div className="mx-auto  flex max-w-7xl flex-col gap-10 px-6 py-16 sm:px-10">
          <div className="grid gap-4 text-emerald-100/85 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-3">
              <h5 className=" uppercase tracking-[0.3em] text-emerald-200/70">
                Site Map
              </h5>
              <nav>
                <ul className="space-y-2  font-medium">
                  <li>
                    <Link className="transition hover:text-white" href="/">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="transition hover:text-white"
                      href="/#rooms"
                    >
                      Rooms
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="transition hover:text-white"
                      href="/#contact"
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="transition hover:text-white"
                      href="/gallery"
                    >
                      Gallery
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="space-y-3">
              <h5 className=" uppercase tracking-[0.3em] text-emerald-200/70">
                Company Details
              </h5>
              <address className="space-y-2  not-italic">
                <p>
                  AK-379-9139, Gyinyase, Arkoh-Mensah Avenue opposite Kumasi
                  High School., Kumasi, Ashanti
                </p>
                <a
                  className="block transition hover:text-white"
                  href="mailto:arkohmenzhotel@gmail.com"
                >
                  arkohmenzhotel@gmail.com
                </a>
                <div className="flex flex-col">
                  <a
                    className="transition hover:text-white"
                    href="tel:+233506205363"
                  >
                    050 6205363
                  </a>
                  <a
                    className="transition hover:text-white"
                    href="tel:+233244750633"
                  >
                    024 4750633
                  </a>
                </div>
              </address>
            </div>
            <div className="space-y-4">
              <h5 className=" uppercase tracking-[0.3em] text-emerald-200/70">
                Follow Us
              </h5>
              <div className="flex gap-3">
                <FooterIcon icon={Facebook} label="Facebook" />
                <FooterIcon icon={Instagram} label="Instagram" />
                <FooterIcon icon={Twitter} label="Twitter" />
                <FooterIcon icon={Linkedin} label="LinkedIn" />
              </div>
            </div>
          </div>
          <div className="relative rounded-3xl   pb-14">
            <p className="absolute -bottom-6 left-10 text-6xl font-black tracking-tight text-emerald-300/20 sm:-bottom-8 sm:text-7xl md:-bottom-10 md:text-8xl">
              Arkomenz&trade;
            </p>
            <div className="flex flex-col gap-4">
              <h4 className=" uppercase tracking-[0.35em] text-emerald-200/80">
                Thanks For Visiting
              </h4>
              <p className="max-w-lg text-lg text-emerald-100/90">
                Stay in touch for exclusive offers, curated experiences, and
                insider news tailored to your next trip.
              </p>
              <button
                type="button"
                className="w-fit rounded-full bg-white px-6 py-3  font-semibold text-emerald-800 transition hover:bg-emerald-100"
              >
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterIcon = ({
  icon: Icon,
  label,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
}) => {
  return (
    <a
      aria-label={label}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 transition hover:border-white hover:bg-white/20"
      href="#"
    >
      <Icon className="h-5 w-5" strokeWidth={1.5} />
    </a>
  );
};

export default Footer;
