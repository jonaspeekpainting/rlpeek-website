import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  getServiceAreas,
  getServiceAreaBySlug,
  getServiceAreaDisplayTitle,
} from "@/lib/content";
import { PageContent } from "@/components/PageContent";
import { ParkCityProjectsSection } from "@/components/ParkCityProjectsSection";
import { SITE_URL, SITE_NAME, PHONE_LINK } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const areas = getServiceAreas();
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = getServiceAreaBySlug(slug);
  if (!area) return { title: "Service Area" };
  const canonical = `${SITE_URL}/${area.path}`;
  const useAbsoluteTitle = slug === "park-city-ut-painting";
  return {
    title: useAbsoluteTitle ? { absolute: area.title } : area.title,
    description: area.description,
    alternates: { canonical },
    openGraph: {
      title: area.title,
      description: area.description,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
    },
  };
}

function LocationPageJsonLd({
  area,
  placeName,
  includeHousePaintingService,
}: {
  area: { path: string; title: string; description: string };
  placeName: string;
  includeHousePaintingService?: boolean;
}) {
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/${area.path}#webpage`,
      url: `${SITE_URL}/${area.path}`,
      name: area.title,
      description: area.description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      areaServed: { "@type": "Place", name: placeName, addressRegion: "UT" },
    },
  ];

  if (includeHousePaintingService) {
    graph.push({
      "@type": "Service",
      "@id": `${SITE_URL}/${area.path}#house-painting`,
      name: "House Painting in Park City, UT",
      description: area.description,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Place", name: "Park City", addressRegion: "UT" },
      serviceType: "House Painting",
    });
  }

  const schema = { "@context": "https://schema.org", "@graph": graph };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function RelatedServiceAreas({ currentSlug }: { currentSlug: string }) {
  const areas = getServiceAreas().filter((a) => a.slug !== currentSlug);
  if (areas.length === 0) return null;

  return (
    <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
      <h2 className="mb-3 text-lg font-semibold text-zinc-800">Nearby service areas</h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {areas.map((area) => (
          <li key={area.slug}>
            <Link href={`/${area.path}`} className="text-sky-600 hover:underline">
              {getServiceAreaDisplayTitle(area)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function ServiceAreaSlugPage({ params }: Props) {
  const { slug } = await params;
  const area = getServiceAreaBySlug(slug);

  if (!area) {
    return (
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <p>Service area not found.</p>
        <Link href="/service-areas" className="mt-4 text-sky-600 hover:underline">
          View all service areas
        </Link>
      </article>
    );
  }

  const displayTitle = getServiceAreaDisplayTitle(area);
  const isParkCity = slug === "park-city-ut-painting";

  return (
    <>
      <LocationPageJsonLd
        area={area}
        placeName={displayTitle}
        includeHousePaintingService={isParkCity}
      />
      <PageContent
        page={area}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/service-areas" },
          { label: displayTitle },
        ]}
        faqSchema={!!(area.faq?.length)}
      />
      {isParkCity && (
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Suspense fallback={null}>
            <ParkCityProjectsSection />
          </Suspense>
        </div>
      )}
      <RelatedServiceAreas currentSlug={slug} />
      <div className="mx-auto max-w-3xl px-4 pb-10 sm:px-6">
        <p className="text-sm text-zinc-600">
          Ready for a free estimate?{" "}
          <Link href="/contact-us" className="font-medium text-sky-600 hover:underline">
            Contact us
          </Link>{" "}
          or call <a href={PHONE_LINK} className="font-medium text-sky-600">435-649-0158</a>.
        </p>
      </div>
    </>
  );
}
