import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YoutubeIcon } from "@/components/icons";
import { footerColumns, site } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t-[6px] border-leaf bg-forest px-4 pb-8 pt-16 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-leaf bg-white">
                <Image
                  alt="Exotic Pets World Pollachi logo"
                  className="h-full w-full object-cover"
                  height={80}
                  src={site.footerLogo}
                  width={80}
                />
              </span>
              <span className="flex flex-col">
                <span className="text-lg font-bold leading-tight">{site.name}</span>
                <span className="text-xs leading-tight text-gray-300">{site.suffix}</span>
              </span>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-gray-300">
              Your one-stop destination for exotic pets, food, accessories & expert care in
              Pollachi.
            </p>
            <div className="flex gap-3">
              {[
                { label: "Facebook", icon: FacebookIcon },
                { label: "Instagram", icon: InstagramIcon },
                { label: "YouTube", icon: YoutubeIcon },
              ].map(({ label, icon: Icon }) => (
                <a
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-500 text-gray-300 transition-colors hover:border-leaf hover:bg-leaf hover:text-white"
                  href="#"
                  key={label}
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
              <a
                aria-label="WhatsApp"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-500 text-gray-300 transition-colors hover:border-leaf hover:bg-leaf hover:text-white"
                href={site.whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-4 font-bold text-white">{column.title}</h3>
              <ul className="flex flex-col gap-2 text-sm text-gray-300">
                {column.links.map((link) => (
                  <li key={link}>
                    <a className="transition-colors hover:text-leaf" href="#">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-4 font-bold text-white">Contact Info</h3>
            <ul className="flex flex-col gap-4 text-sm text-gray-300">
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <a className="transition-colors hover:text-white" href={site.phoneHref}>
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <span>
                  Kannaki Street,
                  <br />
                  Mahalingapuram, Pollachi
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-700/50 pt-6 text-xs text-gray-400 md:flex-row">
          <p>Copyright 2026 Exotic Pets World Pollachi. All rights reserved.</p>
          <p>Made with care for pets and their people.</p>
        </div>
      </div>
    </footer>
  );
}
