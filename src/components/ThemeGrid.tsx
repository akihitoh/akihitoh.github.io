"use client";
// 研究テーマの一覧。番号・題目・キーワードを 1 行に並べ、先頭（重点テーマ）に印を付ける
import { Badge } from "@astryxdesign/core/Badge";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { StatusDot } from "@astryxdesign/core/StatusDot";
import { Text } from "@astryxdesign/core/Text";
import { Token } from "@astryxdesign/core/Token";
import { VStack } from "@astryxdesign/core/VStack";
import type { Lang, ResearchTheme } from "@/lib/types";

export function ThemeGrid({ themes, lang }: { themes: ResearchTheme[]; lang: Lang }) {
  const isEn = lang === "en";
  const focusLabel = isEn ? "Current focus" : "現在の重点テーマ";
  return (
    <ol className="theme-list">
      {themes.map((t, i) => (
        <li key={t.num} className={i === 0 ? "is-focus" : undefined}>
          <span className="num">{t.num}</span>
          <VStack gap={1}>
            <Heading level={3}>{isEn ? t.en_title : t.ja}</Heading>
            {!isEn && <Text type="supporting">{t.en}</Text>}
            {i === 0 && (
              <div style={{ marginTop: 6 }}>
                <Badge variant="green" label={focusLabel} icon={<StatusDot variant="success" label={focusLabel} />} />
              </div>
            )}
          </VStack>
          {isEn ? (
            <Text as="p" color="secondary" display="block">{t.en_desc}</Text>
          ) : (
            <HStack gap={1.5} wrap="wrap">
              {t.tags.map((tag) => (
                <Token key={tag} label={tag} size="sm" />
              ))}
            </HStack>
          )}
        </li>
      ))}
    </ol>
  );
}
