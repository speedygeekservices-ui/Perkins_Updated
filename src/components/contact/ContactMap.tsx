import { SITE } from "@/lib/site";

export function ContactMap() {
  const mapQuery = encodeURIComponent(`${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}`);

  return (
    <section id="office-visit" className="scroll-mt-28 bg-white pb-10 pt-2 md:pb-20">
      <div className="container-padding max-w-6xl">
        <div className="mb-7 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-maroon">Our Tempe office</p><h2 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">Visit The Perkins Agency</h2></div>
          <a href={`https://maps.google.com/?q=${mapQuery}`} target="_blank" rel="noreferrer" className="font-bold text-maroon hover:underline">Get directions →</a>
        </div>
        <p className="mb-6 max-w-2xl text-base leading-7 text-gray-600">Find us at {SITE.address.street}, Tempe, AZ {SITE.address.postalCode}. Look for the Suite 215 door and The Perkins Agency name on the window.</p>
        <div className="mb-6 grid gap-5 sm:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
            <img src="/office/tempe-suite-215-entrance.webp" alt="The Perkins Agency office entrance with Suite 215 marked on the door in Tempe, Arizona" width="640" height="427" loading="lazy" className="aspect-[3/2] w-full object-cover" />
            <figcaption className="px-5 py-4"><h3 className="font-bold text-gray-900">Your arrival: Suite 215</h3><p className="mt-1 text-sm leading-6 text-gray-600">Our entrance and window signage help you spot the office.</p></figcaption>
          </figure>
          <figure className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
            <img src="/office/tempe-office-interior.webp" alt="Inside The Perkins Agency Tempe insurance office, with seating and the agency emblem on the wall" width="1200" height="800" loading="lazy" className="aspect-[3/2] w-full object-cover" />
            <figcaption className="px-5 py-4"><h3 className="font-bold text-gray-900">A place to talk through your coverage</h3><p className="mt-1 text-sm leading-6 text-gray-600">Call our team to arrange a visit to our Tempe office.</p></figcaption>
          </figure>
        </div>
        <p className="mb-5 text-xs text-gray-500">Office photos from The Perkins Agency’s Google Business Profile.</p>
        <div className="group relative h-[260px] overflow-hidden rounded-[20px] border border-gray-200 bg-gray-200 shadow-lg md:h-[320px] md:rounded-[24px]">
      <a
        href={`https://maps.google.com/?q=${mapQuery}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Open directions to The Perkins Agency in Google Maps"
        className="absolute inset-0 z-10"
      />
      <iframe
        src="https://www.google.com/maps?q=5235%20S%20Kyrene%20Rd%20Suite%20215%2C%20Tempe%2C%20AZ%2085283&output=embed"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        title={`${SITE.name} office map`}
        referrerPolicy="no-referrer-when-downgrade"
        className="pointer-events-none"
      />
      
      {/* Hover tooltip */}
      <div className="absolute bottom-5 left-5 z-20 rounded-lg bg-white/95 px-5 py-3 shadow-lg opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none">
        <p className="text-sm font-semibold text-gray-900">Click to open in Google Maps</p>
      </div>
        </div>
      </div>
    </section>
  );
}
