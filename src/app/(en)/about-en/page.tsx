import { ProfileHero } from "@/components/ProfileHero";
import { ThemeGrid } from "@/components/ThemeGrid";
import { CvColumns, LinkList, SectionHeader } from "@/components/ui";
import { getActivities, getCv, getResearch } from "@/lib/data";
import { KAKEN_URL_EN, RESEARCHMAP_URL, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({ lang: "en", title: "About", path: "/about-en/" });

export default function AboutEnPage() {
  const cv = getCv();
  const act = getActivities();
  const current = "Current";
  return (
    <>
      <ProfileHero lang="en" />
      <section id="research" className="container band">
        <div style={{ marginBottom: 24 }}>
          <SectionHeader eyebrow="Research Interests" title="Research areas" />
        </div>
        <ThemeGrid themes={getResearch()} lang="en" />
      </section>
      <section id="cv" className="container band" style={{ paddingBottom: 96 }}>
        <CvColumns
          currentLabel={current}
          left={[
            { eyebrow: "Career", title: "Appointments", order: 1, rows: cv.appointments.map((a) => ({ when: a.when, what: a.en, current: a.current })) },
            {
              eyebrow: "Service",
              title: "Professional Service",
              order: 4,
              rows: [
                ...act.committees.map((c) => ({ when: c.en_when, what: c.en_title })),
                ...act.memberships.map((m) => ({ when: m.en_when, what: `Member, ${m.en_title}` })),
              ],
            },
          ]}
          right={[
            { eyebrow: "Education", title: "Degrees", order: 2, currentLabel: "Highest degree", rows: cv.education.map((e) => ({ when: e.when, what: e.en, current: e.current })) },
            { eyebrow: "Recognition", title: "Awards", order: 3, rows: act.awards.map((a) => ({ when: a.en_when, what: a.en_title, sub: a.note })) },
          ]}
        >
          <LinkList
            title="Links"
            order={5}
            links={[
              { label: "Publications", href: "/en/publications/" },
              { label: "Research funding", href: "/en/funding/" },
              { label: "researchmap", href: `${RESEARCHMAP_URL}?lang=en`, external: true },
              { label: "KAKEN database", href: KAKEN_URL_EN, external: true },
            ]}
          />
        </CvColumns>
      </section>
    </>
  );
}
