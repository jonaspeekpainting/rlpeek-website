import type { Metadata } from "next";
import Link from "next/link";
import { getPageByPath } from "@/lib/content";
import { PageContent } from "@/components/PageContent";
import { ContactForm } from "@/components/ContactForm";
import { ReviewsSection } from "@/components/ReviewsSection";
import { getGoogleReviews } from "@/lib/googleReviews";
import {
  CONTACT_ESTIMATE_FAQ,
  faqPageSchemaEntity,
  LOCAL_SERVICE_SEO,
} from "@/lib/seo";
import { SITE_URL, PHONE, PHONE_LINK, GOOGLE_BUSINESS_PROFILE_URL } from "@/lib/site";
import { Anchor, Box, Button, Card, Grid, GridCol, Paper, Stack, Text, Title } from "@mantine/core";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPageByPath("contact-us");
  const seo = LOCAL_SERVICE_SEO.paintingEstimate;
  return {
    title: { absolute: seo.title },
    description: page?.description ?? seo.description,
    alternates: { canonical: `${SITE_URL}/contact-us` },
    openGraph: {
      title: seo.title,
      description: page?.description ?? seo.description,
      url: `${SITE_URL}/contact-us`,
    },
  };
}

function ContactPageJsonLd() {
  const seo = LOCAL_SERVICE_SEO.paintingEstimate;
  const contactUrl = `${SITE_URL}/contact-us`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${contactUrl}#webpage`,
        url: contactUrl,
        name: seo.h1,
        description: seo.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Service",
        name: "Painting Estimate",
        description: seo.description,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "City", name: "Park City", addressRegion: "UT" },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          description: "Free in-home painting estimate",
          availability: "https://schema.org/InStock",
        },
      },
      faqPageSchemaEntity(CONTACT_ESTIMATE_FAQ, contactUrl),
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function ContactUsPage() {
  const page = getPageByPath("contact-us");
  const reviews = await getGoogleReviews({ minRating: 5, maxCount: 3 });
  const seo = LOCAL_SERVICE_SEO.paintingEstimate;

  return (
    <>
      <ContactPageJsonLd />
      <PageContent
        page={
          page ?? {
            path: "contact-us",
            slug: "contact-us",
            title: seo.h1,
            displayTitle: seo.h1,
            description: seo.description,
          }
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Free Painting Estimate" },
        ]}
      >
        <Box mt="xl">
          <Grid gutter="lg" mb="lg">
            <GridCol span={{ base: 12, lg: 8 }}>
              <Paper
                shadow="sm"
                p="xl"
                radius="md"
                style={{
                  border: "none",
                  boxShadow: "0 -8px 18px -6px rgba(0,0,0,0.11), 0 1px 4px 0 rgba(0,0,0,0.04)",
                }}
              >
                <ContactForm />
              </Paper>
            </GridCol>
            <GridCol span={{ base: 12, lg: 4 }}>
              <ReviewsSection
                reviews={reviews}
                title="Recent 5-Star Reviews"
                maxItems={3}
                columns={{ base: 1 }}
                showViewAll
                viewAllHref="/reviews"
                viewAllLabel="Read Our Google Reviews"
              />
            </GridCol>
          </Grid>

          <Anchor
            href={PHONE_LINK}
            component="a"
            style={{
              display: "block",
              marginBottom: 24,
              width: "100%",
              textDecoration: "none",
            }}
            className="no-underline"
          >
            <Button
              component="span"
              variant="light"
              color="brand"
              size="md"
              radius="md"
              fullWidth
              style={{
                fontWeight: 600,
                justifyContent: "center",
                display: "flex",
                alignItems: "center",
                gap: 8,
                pointerEvents: "none",
              }}
              tabIndex={-1}
            >
              Call Us: {PHONE}
            </Button>
          </Anchor>

          <Box
            bg="brand.0"
            p="xl"
            mb="xl"
            style={{ borderRadius: "var(--mantine-radius-md)" }}
          >
            <Box mb="xl">
              <Title order={4} fw={600} mb="sm" c="brand.8" size="sm" tt="uppercase">
                What happens during the visit?
              </Title>
              <Box component="ul" mb="md" pl="lg" style={{ listStyleType: "disc", listStylePosition: "outside" }}>
                <Text component="li" size="sm" c="dimmed" mb="xs">
                  We&apos;ll begin by discussing exactly what you&apos;re looking for and how we can help make your home shine.
                </Text>
                <Text component="li" size="sm" c="dimmed" mb="xs">
                  Next, we&apos;ll walk around the property together to evaluate the areas that need attention now and identify any that can be addressed at a later time.
                </Text>
                <Text component="li" size="sm" c="dimmed" mb="xs">
                  Before we leave, we&apos;ll prepare your estimate and review it with you so you have everything in hand.
                </Text>
                <Text component="li" size="sm" c="dimmed">
                  Please plan for about an hour for this appointment.
                </Text>
              </Box>
            </Box>
            <Box>
              <Title order={4} fw={600} mb="sm" c="brand.8" size="sm" tt="uppercase">
                About us
              </Title>
              <Text size="sm" c="dimmed">
                At RL Peek Painting, we take pride in being a trusted local painting company known for quality
                craftsmanship, reliable service, and long-lasting results. Since 1987, we have proudly served homeowners
                and businesses throughout Summit and Wasatch County, delivering professional{" "}
                <Link href="/services/interior-services/painting" className="text-brand-6 hover:underline">
                  interior painting
                </Link>
                ,{" "}
                <Link href="/services/exterior-services/painting" className="text-brand-6 hover:underline">
                  exterior painting
                </Link>
                , staining, and wood refinishing services with meticulous attention to detail.{" "}
                <Anchor
                  href={GOOGLE_BUSINESS_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="sm"
                  c="brand.6"
                  className="hover:underline"
                >
                  Find us on Google
                </Anchor>
                .
              </Text>
            </Box>
          </Box>

          <Box component="section" aria-labelledby="estimate-faq-heading" mb="xl">
            <Title order={2} id="estimate-faq-heading" size="h2" fw={700} c="dark" mb="md">
              Painting Estimate FAQs
            </Title>
            <Text size="md" c="dimmed" mb="lg">
              Common questions about getting a free painting estimate in Park City and Summit &amp; Wasatch County.
            </Text>
            <Stack gap="md">
              {CONTACT_ESTIMATE_FAQ.map(({ question, answer }) => (
                <Card key={question} withBorder padding="lg" radius="md">
                  <Text fw={600} c="dark" size="md" component="h3">
                    {question}
                  </Text>
                  <Text size="sm" c="dimmed" mt="xs" lh={1.6}>
                    {answer}
                  </Text>
                </Card>
              ))}
            </Stack>
            <Text size="sm" c="dimmed" mt="lg">
              Ready to get started?{" "}
              <Link href="/services/interior-services/painting" className="text-brand-6 hover:underline">
                Interior painting
              </Link>
              {" · "}
              <Link href="/services/exterior-services/painting" className="text-brand-6 hover:underline">
                Exterior painting
              </Link>
              {" · "}
              <Link href="/service-areas/park-city-ut-painting" className="text-brand-6 hover:underline">
                House painting in Park City
              </Link>
            </Text>
          </Box>
        </Box>
      </PageContent>
    </>
  );
}
