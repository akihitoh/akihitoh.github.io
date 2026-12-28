import { HStack } from "@astryxdesign/core/HStack";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { KAKEN_URL_EN, KAKEN_URL_JA, RESEARCHMAP_URL } from "@/lib/site";
import type { Lang } from "@/lib/types";

// ビルド日時を最終更新日として表示する
const BUILT_AT = new Date();

function formatDate(d: Date, lang: Lang): string {
  return lang === "en"
    ? d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Tokyo" })
    : d.toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Tokyo" });
}

export function SiteFooter({ lang }: { lang: Lang }) {
  const isEn = lang === "en";
  return (
    <footer className="site-footer" style={{ borderTop: "1px solid var(--color-border)" }}>
      <div className="container" style={{ paddingBlock: 28 }}>
        <HStack justify="between" align="center" wrap="wrap" gap={3}>
          <Text weight="semibold">
            {isEn ? "Akihito Hiromori" : "廣森 聡仁"}
            {!isEn && (
              <Text type="supporting"> Akihito Hiromori</Text>
            )}
          </Text>
          <HStack gap={4} align="center" wrap="wrap">
            <Link href={isEn ? `${RESEARCHMAP_URL}?lang=en` : RESEARCHMAP_URL} isExternalLink>researchmap</Link>
            <Link href={isEn ? KAKEN_URL_EN : KAKEN_URL_JA} isExternalLink>KAKEN</Link>
          <Text type="supporting">
            {isEn ? "Last updated " : "最終更新 "}
            {formatDate(BUILT_AT, lang)} · © {BUILT_AT.getFullYear()} Akihito Hiromori
          </Text>
          </HStack>
        </HStack>
        <div style={{ marginTop: 12 }}>
          <Text type="supporting">
            {isEn
              ? "This site uses Google Analytics to understand how it is accessed."
              : "このサイトでは、アクセス状況の把握のために Google Analytics を利用しています。"}
          </Text>
        </div>
      </div>
    </footer>
  );
}
