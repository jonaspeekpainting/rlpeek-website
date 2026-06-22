import type { Metadata } from "next";
import { getPageByPath } from "@/lib/content";
import { PageContent } from "@/components/PageContent";
import { ReviewsPageClient } from "@/components/ReviewsPageClient";
import { getGoogleReviews } from "@/lib/googleReviews";
import { SITE_URL } from "@/lib/site";
import { Text } from "@mantine/core";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPageByPath("reviews");
  const title = page?.title ?? "Client Testimonials - Park City Painters";
  return {
    title: { absolute: `${title} | RL Peek Painting` },
    description: page?.description,
    alternates: { canonical: `${SITE_URL}/reviews` },
  };
}

function ReviewsPageJsonLd({
  reviews,
}: {
  reviews: Awaited<ReturnType<typeof getGoogleReviews>>;
}) {
  const reviewCount = reviews.length;
  const ratingValue =
    reviewCount > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
      : null;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/reviews#webpage`,
    url: `${SITE_URL}/reviews`,
    name: "Client Testimonials - Park City Painters",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };

  if (reviewCount > 0 && ratingValue !== null) {
    schema.mainEntity = {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: "RL Peek Painting",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: Math.round(ratingValue * 10) / 10,
        reviewCount,
        bestRating: 5,
      },
      review: reviews.slice(0, 10).map((r) => ({
        "@type": "Review",
        author: { "@type": "Person", name: r.authorDisplayName },
        reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
        reviewBody: r.text,
      })),
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function ReviewsPage() {
  const page = getPageByPath("reviews");
  const initialReviews = await getGoogleReviews({ minRating: 5, maxCount: 50 });

  return (
    <>
      <ReviewsPageJsonLd reviews={initialReviews} />
      <PageContent
      page={page ?? { path: "reviews", slug: "reviews", title: "Client Testimonials", description: "" }}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Reviews" }]}
    >
      <Text size="md" c="dark" mt="md" mb="xl">
        We&apos;re proud of our reputation. Read what our clients say about working with RL Peek Painting. You can
        also leave a review or submit feedback via our contact page.
      </Text>
      <ReviewsPageClient initialReviews={initialReviews} />
    </PageContent>
    </>
  );
}
