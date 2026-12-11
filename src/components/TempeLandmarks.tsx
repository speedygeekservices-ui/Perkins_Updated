import { Link } from "wouter";

const landmarks = [
  {
    slug: "asu-stadium",
    title: "ASU & Mountain America Stadium",
    alt: "Football field and stands inside ASU's Sun Devil Stadium in Tempe, photographed in 2021",
    description: "Arizona State University's Tempe campus and its football stadium are familiar parts of the city's identity. Mountain America Stadium, formerly Sun Devil Stadium, sits at 500 E. Veterans Way.",
    source: "https://commons.wikimedia.org/wiki/File:2021_Sun_Devil_Stadium_1.jpg",
    author: "Beyond My Ken",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    year: "2021",
    height: 811,
  },
  {
    slug: "tempe-town-lake",
    title: "Tempe Town Lake",
    alt: "Tempe Town Lake with illuminated buildings and bridges reflected in the water at night",
    description: "The lake and surrounding paths are a recognizable part of downtown Tempe. From neighborhoods around the lake to south Tempe, our team helps residents and business owners start a coverage conversation.",
    source: "https://commons.wikimedia.org/wiki/File:Tempe_Town_Lake_(1)_(6160312347).jpg",
    author: "Alan Stark",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    year: "2011",
    height: 682,
  },
];

export function TempeLandmarks() {
  return <section aria-labelledby="tempe-landmarks-heading" className="mb-12">
    <p className="mb-3 text-sm font-bold uppercase tracking-widest text-maroon">Our community</p>
    <h2 id="tempe-landmarks-heading" className="text-3xl font-display font-bold text-maroon">Familiar places. Local conversations.</h2>
    <p className="mt-4 max-w-3xl leading-8">Tempe is home to university neighborhoods, established residential streets and independent businesses. Our office is on South Kyrene Road, where we help you consider insurance around your home, vehicles, family and work.</p>
    <div className="mt-7 grid gap-7 md:grid-cols-2">
      {landmarks.map(place => <article key={place.slug} className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <figure>
          <img src={`/images/tempe/${place.slug}-1200.webp`} srcSet={`/images/tempe/${place.slug}-640.webp 640w, /images/tempe/${place.slug}-1200.webp 1200w`} sizes="(max-width: 767px) 100vw, 480px" width={1200} height={place.height} loading="lazy" decoding="async" alt={place.alt} className="aspect-[16/10] w-full object-cover" />
          <figcaption className="px-5 pt-3 text-xs leading-5 text-gray-600">
            <a className="underline" href={place.source}>Photo: {place.author}, {place.year}</a> · <a className="underline" href={place.licenseUrl}>{place.license}</a>. Resized, converted to WebP and cropped for display.
          </figcaption>
        </figure>
        <div className="p-5"><h3 className="text-xl font-bold text-maroon">{place.title}</h3><p className="mt-3 leading-7">{place.description}</p></div>
      </article>)}
    </div>
    <p className="mt-5 text-sm leading-6 text-gray-600">These photographs show community landmarks, not our office. The Perkins Agency is independent and is not affiliated with or endorsed by ASU or these venues.</p>
    <p className="mt-5 leading-7">Looking for a starting point? Explore <Link href="/personal" className="font-semibold text-maroon underline">personal insurance</Link> or <Link href="/commercial" className="font-semibold text-maroon underline">business coverage</Link>, then <Link href="/contact" className="font-semibold text-maroon underline">contact our Tempe team</Link> about your needs.</p>
  </section>;
}
