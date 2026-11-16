import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { blogPosts } from "@/lib/data";
import { SITE_AREAS, SITE_NAME, SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, CORE_ENTITY } from "@/lib/seo/schema";
import { pageImages } from "@/lib/images";
import { CardThumb } from "@/components/ui/content-image";

export const metadata: Metadata = {
  title: "Cleaning Guides for Deltona, FL",
  description:
    "Expert cleaning guides for Deltona homeowners, landlords, property managers, Airbnb hosts, and local businesses—move-out checklists, turnover tips, and more.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Cleaning Guides for Deltona, FL | ${SITE_NAME}`,
    description:
      "AEO-ready guides on move-out inspections, house cleaning, and commercial hygiene in Deltona and Volusia County.",
    url: "/blog",
  },
};

const postImages: Record<string, { src: string; alt: string }> = {
  "deltona-move-out-cleaning-landlord-inspection-checklist": pageImages.blogMoveOut,
};

export default function BlogIndexPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/blog#webpage`,
    url: `${SITE_URL}/blog`,
    name: "Cleaning Guides for Deltona, FL",
    about: { "@type": "Thing", name: CORE_ENTITY },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: blogPosts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };

  const hero = pageImages.blogIndex;

  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumb} />
      <JsonLd data={collectionSchema} />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/55"
            aria-hidden="true"
          />
        </div>
        <Container className="relative py-12 md:py-20">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-4">
            Cleaning Guides for Deltona, FL
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Practical playbooks for homeowners, landlords, property managers, Airbnb hosts,
            and local businesses across Deltona and Volusia County.
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16 border-b">
        <Container>
          <div className="max-w-3xl space-y-5 text-muted-foreground leading-relaxed">
            <p>
              {SITE_NAME} is a licensed and insured cleaning company serving {SITE_AREAS.join(", ")}.
              This blog hub collects longer-form local guidance—inspection-ready move-outs, humidity-aware
              home care, and the operational details hosts and managers need before they book a crew.
            </p>
            <p>
              Deltona housing mixes established single-family neighborhoods, rentals, and short-term listings
              that all face the same Central Florida pattern: pollen at entries, humidity in baths and closets,
              and kitchens that show wear between infrequent cleans. Our articles start from those conditions
              instead of generic national checklists.
            </p>
            <p>
              Looking for pricing logic or rental prep first? Pair these posts with our{" "}
              <Link href="/guides" className="font-semibold text-primary hover:underline">
                Deltona cleaning guides
              </Link>
              —including house cleaning costs, move-in checklists, and Volusia humidity tips. Ready to schedule?{" "}
              <Link href="/#booking" className="font-semibold text-primary hover:underline">
                Get an instant quote
              </Link>{" "}
              or browse{" "}
              <Link href="/services/house-cleaning" className="font-semibold text-primary hover:underline">
                house cleaning
              </Link>
              ,{" "}
              <Link href="/services/move-out-cleaning" className="font-semibold text-primary hover:underline">
                move-out cleaning
              </Link>
              , and{" "}
              <Link href="/services/airbnb-cleaning" className="font-semibold text-primary hover:underline">
                Airbnb cleaning
              </Link>
              .
            </p>
            <p>
              New articles publish here as we document real Deltona and Volusia workflows—landlord fail zones,
              photo-proof standards, and vacancy timing. Start with the featured post below, then use the guides
              hub when you need a broader planning overview.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <h2 className="text-2xl font-bold tracking-tight mb-8">Latest articles</h2>
          <ul className="grid gap-6 max-w-3xl">
            {blogPosts.map((post) => {
              const image =
                postImages[post.slug] ?? pageImages.blogIndex;
              return (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block overflow-hidden rounded-lg border hover:border-primary transition-colors"
                  >
                    <CardThumb src={image.src} alt={image.alt} />
                    <div className="p-6">
                      <p className="text-sm text-muted-foreground mb-2">
                        Updated {post.dateModified}
                      </p>
                      <h2 className="text-xl font-bold mb-2">{post.title}</h2>
                      <p className="text-muted-foreground">{post.description}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
    </div>
  );
}
