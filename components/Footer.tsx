import Image from "next/image";
import Link from "next/link";
import { Anchor, Box, Container, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { IconBrandFacebook, IconBrandInstagram, IconBrandLinkedin, IconBrandYoutube } from "@tabler/icons-react";
import { SITE_NAME, PHONE, PHONE_LINK, ADDRESS, s3Image, GOOGLE_BUSINESS_PROFILE_URL } from "@/lib/site";

const footerLinks = [
  { href: "/contact-us", label: "Free Painting Estimate" },
  { href: "/services/interior-services/painting", label: "Interior Painting" },
  { href: "/services/exterior-services/painting", label: "Exterior Painting" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/service-areas/park-city-ut-painting", label: "House Painting in Park City" },
  { href: "/service-areas/deer-valley-ut-painting", label: "Deer Valley" },
  { href: "/reviews", label: "Client Reviews" },
  { href: GOOGLE_BUSINESS_PROFILE_URL, label: "Google Reviews", external: true },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/site-map", label: "Sitemap" },
];

export function Footer() {
  const fullAddress = `${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.postalCode}`;
  return (
    <Box
      component="footer"
      bg="gray.0"
      className="border-t border-gray-2"
      py="xl"
    >
      <Container size="lg">
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="xl">
          <Stack gap="sm">
            <Link href="/" className="inline-block">
              <Image
                src={s3Image("images/logo.png")}
                alt={SITE_NAME}
                width={140}
                height={42}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <Text size="sm" c="dimmed" maw={280}>
              Quality interior and exterior painting services for Summit and Wasatch County since 1987.
            </Text>
          </Stack>
          <Stack gap="xs">
            <Title order={3} fw={600} c="dark">
              Contact
            </Title>
            <Text size="sm" c="dimmed">
              {fullAddress}
            </Text>
            <Anchor href={PHONE_LINK} size="sm" fw={600} c="brand.6" className="no-underline hover:underline" component="a">
              {PHONE}
            </Anchor>
          </Stack>
          <Stack gap="xs">
            <Title order={3} fw={600} c="dark">
              Quick Links
            </Title>
            <Stack gap={4}>
              {footerLinks.map(({ href, label, external }) =>
                external ? (
                  <Anchor
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="sm"
                    c="dimmed"
                    className="no-underline hover:underline hover:text-dark"
                  >
                    {label}
                  </Anchor>
                ) : (
                  <Link key={href} href={href} className="no-underline hover:underline">
                    <Text size="sm" c="dimmed" className="hover:text-dark">
                      {label}
                    </Text>
                  </Link>
                )
              )}
            </Stack>
          </Stack>
          <Stack gap="xs">
            <Title order={3} fw={600} c="dark">
              Follow Us
            </Title>
            <Group gap="sm">
              <Anchor
                href="https://www.instagram.com/peekpainting/"
                target="_blank"
                rel="noopener noreferrer"
                component="a"
                c="dimmed"
                className="hover:text-dark transition-colors"
                aria-label="Instagram"
              >
                <IconBrandInstagram size={28} stroke={1.5} />
              </Anchor>
              <Anchor
                href="https://www.facebook.com/PeekPainting"
                target="_blank"
                rel="noopener noreferrer"
                component="a"
                c="dimmed"
                className="hover:text-dark transition-colors"
                aria-label="Facebook"
              >
                <IconBrandFacebook size={28} stroke={1.5} />
              </Anchor>
              <Anchor
                href="https://www.linkedin.com/company/rl-peek-painting"
                target="_blank"
                rel="noopener noreferrer"
                component="a"
                c="dimmed"
                className="hover:text-dark transition-colors"
                aria-label="LinkedIn"
              >
                <IconBrandLinkedin size={28} stroke={1.5} />
              </Anchor>
              <Anchor
                href="https://www.youtube.com/channel/UCTZLv2ZyYEihJa9nmFNBbNw"
                target="_blank"
                rel="noopener noreferrer"
                component="a"
                c="dimmed"
                className="hover:text-dark transition-colors"
                aria-label="YouTube"
              >
                <IconBrandYoutube size={28} stroke={1.5} />
              </Anchor>
            </Group>
            <Box mt="xs" maw={200}>
              <Image
                src="/images/PCCOC_partner.jpg"
                alt="Proud Partner of Park City, UT"
                width={200}
                height={80}
                className="h-auto w-full object-contain"
              />
            </Box>
          </Stack>
        </SimpleGrid>
        <Box mt="xl" pt="lg" style={{ borderTop: "1px solid var(--mantine-color-gray-2)" }}>
          <Text size="sm" c="dimmed" ta="center">
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </Text>
        </Box>
      </Container>
    </Box>
  );
}
