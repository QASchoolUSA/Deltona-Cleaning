import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { guides } from "@/lib/guides";
import { SITE_AREAS, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Deltona Cleaning Guides",
  description: "Practical local guides to house cleaning prices, rental move-ins, and humidity-aware home care in Deltona and Volusia County.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Local resources</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Deltona Cleaning Guides</h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            Straightforward, sourced advice for comparing cleaning services, preparing a rental, and caring for a
            Central Florida home—written for Deltona and Volusia County, not a generic Florida template.
          </p>
          <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              {SITE_NAME} serves {SITE_AREAS.join(", ")}. These guides answer the questions people ask before they
              book: what shapes a fair house-cleaning price, how to prep a rental after keys change hands, and which
              humidity habits actually reduce bathroom and closet problems between professional visits.
            </p>
            <p>
              Deltona and inland Volusia County see long warm, humid stretches. Air-conditioning helps, but baths,
              laundry rooms, and closed closets still collect moisture and film faster than many national cleaning
              checklists admit. Rentals add another layer: empty cabinets, documented condition photos, and clear
              notes on whether garages or screened patios are in scope. The guides below treat those local details as
              the default, not an afterthought.
            </p>
            <p>
              Use the{" "}
              <Link href="/guides/deltona-house-cleaning-cost-guide" className="font-semibold text-primary hover:underline">
                pricing guide
              </Link>{" "}
              when you are comparing quotes, the{" "}
              <Link href="/guides/move-in-cleaning-checklist-deltona-rentals" className="font-semibold text-primary hover:underline">
                move-in checklist
              </Link>{" "}
              when a rental needs a clean start, and the{" "}
              <Link href="/guides/humidity-mold-conscious-cleaning-volusia-county" className="font-semibold text-primary hover:underline">
                humidity tips
              </Link>{" "}
              when moisture is already winning in baths or closets. For landlord inspection detail, see our{" "}
              <Link href="/blog" className="font-semibold text-primary hover:underline">
                blog hub
              </Link>{" "}
              and the{" "}
              <Link
                href="/blog/deltona-move-out-cleaning-landlord-inspection-checklist"
                className="font-semibold text-primary hover:underline"
              >
                move-out inspection checklist
              </Link>
              .
            </p>
            <p>
              When you are ready for a number on your address,{" "}
              <Link href="/#booking" className="font-semibold text-primary hover:underline">
                request an instant quote
              </Link>
              . Guides here are planning tools—your final price still depends on bedrooms, bathrooms, condition,
              frequency, and add-ons. Prefer to skim services first? Start with{" "}
              <Link href="/services/house-cleaning" className="font-semibold text-primary hover:underline">
                house cleaning
              </Link>{" "}
              or{" "}
              <Link href="/services/move-out-cleaning" className="font-semibold text-primary hover:underline">
                move-out cleaning
              </Link>
              .
            </p>
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {guides.map((guide) => (
            <article key={guide.slug} className="flex flex-col rounded-2xl border bg-background p-6">
              <h2 className="text-2xl font-bold">{guide.title}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{guide.description}</p>
              <Link href={`/guides/${guide.slug}`} className="mt-6 font-semibold text-primary">Read guide →</Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
