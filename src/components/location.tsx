import { site } from "@/lib/site-data";
import { MapPin, Phone, Clock } from "lucide-react";

export function Location() {
  return (
    <section className="mb-16">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-forest md:text-4xl">Visit Our Store</h2>
        <p className="mt-2 text-gray-600">Find us in the heart of Pollachi for all your pet needs.</p>
      </div>

      <div className="flex flex-col gap-8 rounded-3xl bg-forest-light p-8 md:flex-row md:items-center md:p-12">
        <div className="flex-1 space-y-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-white">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-forest">Address</h3>
              <p className="mt-1 text-gray-600">{site.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-white">
              <Phone className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-forest">Phone</h3>
              <a href={site.phoneHref} className="mt-1 block text-leaf hover:underline">
                {site.phone}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-white">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-forest">Working Hours</h3>
              <p className="mt-1 text-gray-600">{site.hours}</p>
            </div>
          </div>
        </div>

        <div className="h-[300px] w-full flex-1 overflow-hidden rounded-2xl bg-gray-200 md:h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.3644026526127!2d76.9995!3d10.6666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDM5JzU5LjgiTiA3NsKwNTknNTguMiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="Google Maps Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
