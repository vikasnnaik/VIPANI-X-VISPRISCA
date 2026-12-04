import { SITE, absoluteUrl } from "@/lib/seo";
import { servicesData } from "@/data/services";
import { solutionsData } from "@/data/solutions";
import { industriesData } from "@/data/industries";
import { blogPosts, faqList } from "@/data/resources";
import { homeFaqs } from "@/data/home";

export const dynamic = "force-static";

/** llms.txt — a concise, plain-text map of the site for AI assistants and answer engines (GEO). */
export function GET() {
  const lines: string[] = [];
  lines.push(`# ${SITE.name}`);
  lines.push("");
  lines.push(`> ${SITE.description}`);
  lines.push("");
  lines.push(
    `${SITE.name} is the business technology and growth practice of ${SITE.legalName}, based in ${SITE.locality}, ${SITE.region}, India, serving clients in India and worldwide. One accountable team designs, builds and supports ERP systems, websites, custom software, automation and cloud infrastructure, and runs performance marketing (Meta Ads and affiliate programs). Clients own their code, data and ad accounts. Contact: ${SITE.email}.`
  );
  lines.push("");
  lines.push("## Services");
  for (const s of servicesData) lines.push(`- [${s.title}](${absoluteUrl(`/services/${s.slug}`)}): ${s.tagline}`);
  lines.push("");
  lines.push("## Solutions by business problem");
  for (const s of solutionsData) lines.push(`- [${s.title}](${absoluteUrl(`/solutions/${s.slug}`)}): ${s.problemStatement}`);
  lines.push("");
  lines.push("## Industries");
  for (const i of industriesData) lines.push(`- [${i.name}](${absoluteUrl(`/industries/${i.slug}`)})`);
  lines.push("");
  lines.push("## Key pages");
  lines.push(`- [Pricing & engagement models](${absoluteUrl("/pricing")})`);
  lines.push(`- [About Vipani](${absoluteUrl("/about")})`);
  lines.push(`- [Support plans & SLAs](${absoluteUrl("/support")})`);
  lines.push(`- [Security practices](${absoluteUrl("/security")})`);
  lines.push(`- [Free tools: website cost estimator, automation ROI calculator, ERP readiness assessment](${absoluteUrl("/tools")})`);
  lines.push(`- [Contact](${absoluteUrl("/contact")})`);
  lines.push("");
  lines.push("## Articles");
  for (const p of blogPosts) lines.push(`- [${p.title}](${absoluteUrl(`/resources/blog/${p.slug}`)}): ${p.summary}`);
  lines.push("");
  lines.push("## Frequently asked questions");
  for (const f of [...homeFaqs, ...faqList]) {
    lines.push(`### ${f.question}`);
    lines.push(f.answer);
    lines.push("");
  }
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
