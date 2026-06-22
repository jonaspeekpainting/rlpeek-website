import Image from "next/image";
import Link from "next/link";
import { Box, SimpleGrid, Text, Title } from "@mantine/core";
import { fetchPages } from "@/lib/pagesApi";
import { decodeHtmlEntities } from "@/lib/decodeHtml";
import { s3Image } from "@/lib/site";

function isParkCityProject(title: string, body: string): boolean {
  const text = `${title} ${body}`.toLowerCase();
  return text.includes("park city");
}

export async function ParkCityProjectsSection() {
  const projects = await fetchPages({ type: "project", maxCount: 50 });
  const parkCityProjects = projects
    .filter((p) => isParkCityProject(p.title, p.body))
    .slice(0, 6);

  if (parkCityProjects.length === 0) return null;

  return (
    <Box component="section" mt="xl" aria-labelledby="park-city-projects-heading">
      <Title order={2} id="park-city-projects-heading" size="h2" fw={700} c="dark" mb="md" className="text-2xl sm:text-3xl">
        Projects Completed in Park City
      </Title>
      <Text size="md" c="dimmed" mb="lg">
        Examples from our portfolio of house painting and finishing work in Park City, UT.
      </Text>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
        {parkCityProjects.map((project) => {
          const title = decodeHtmlEntities(project.title).split("|")[0].trim();
          const imageKey = project.image_keys?.[0];
          return (
            <Link
              key={project.slug}
              href={`/latest-projects/${project.slug}`}
              className="no-underline group block overflow-hidden rounded-lg border border-gray-2 bg-white"
            >
              {imageKey && (
                <Box className="relative aspect-[4/3] w-full overflow-hidden bg-gray-1">
                  <Image
                    src={s3Image(imageKey)}
                    alt={title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </Box>
              )}
              <Box p="sm">
                <Text size="sm" fw={600} c="dark" className="group-hover:text-sky-600">
                  {title}
                </Text>
              </Box>
            </Link>
          );
        })}
      </SimpleGrid>
      <Text size="sm" mt="md">
        <Link href="/latest-projects" className="text-sky-600 hover:underline">
          View all projects
        </Link>
      </Text>
    </Box>
  );
}
