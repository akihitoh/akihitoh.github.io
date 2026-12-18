"use client";
// ページ間で共有する小さな表示部品
import { Link } from "@astryxdesign/core/Link";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { StatusDot } from "@astryxdesign/core/StatusDot";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  /** 見出しの横に添える補足（英語名など） */
  sub?: string;
  desc?: string;
  count?: string;
  level?: 1 | 2;
}

/** セクション見出し（小見出し・タイトル・説明・件数） */
export function SectionHeader({ eyebrow, title, sub, desc, count, level = 2 }: SectionHeaderProps) {
  return (
    <HStack justify="between" align="end" wrap="wrap" gap={4}>
      <VStack gap={1}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <div className="sec-head">
          <HStack align="end" gap={3} wrap="wrap">
            <Heading level={level}>{title}</Heading>
            {sub && <Text type="supporting">{sub}</Text>}
          </HStack>
        </div>
        {desc && (
          <Text as="p" type="body" color="secondary" display="block">
            {desc}
          </Text>
        )}
      </VStack>
      {count && <Text type="supporting" hasTabularNumbers>{count}</Text>}
    </HStack>
  );
}

export interface CvRow {
  when: string;
  what: string;
  sub?: string;
  current?: boolean;
}

/** 年月と内容の 2 列リスト（略歴・受賞・学会活動など） */
export function CvRows({ rows, currentLabel }: { rows: CvRow[]; currentLabel: string }) {
  return (
    <div>
      {rows.map((r, i) => (
        <div className="cv-row" key={`${r.when}-${i}`}>
          <HStack gap={1.5} align="center">
            {r.current && <StatusDot variant="success" label={currentLabel} />}
            <Text type="supporting" weight={r.current ? "semibold" : undefined} hasTabularNumbers>
              {r.when}
            </Text>
          </HStack>
          <VStack gap={0.5}>
            <Text>{r.what}</Text>
            {r.sub && <Text type="supporting">{r.sub}</Text>}
          </VStack>
        </div>
      ))}
    </div>
  );
}

export interface CvSectionData {
  eyebrow?: string;
  title: string;
  rows: CvRow[];
  /** 現職・最終学位などの印に付けるラベル（省略時は currentLabel） */
  currentLabel?: string;
  /** 狭い画面で 1 列に並べるときの順番 */
  order?: number;
}

/** 見出しと年月リストの 1 区画（略歴・受賞など） */
export function CvSection({ section, currentLabel }: { section: CvSectionData; currentLabel: string }) {
  return (
    <section style={{ order: section.order }}>
      <VStack gap={3}>
        <SectionHeader eyebrow={section.eyebrow} title={section.title} />
        <CvRows rows={section.rows} currentLabel={section.currentLabel ?? currentLabel} />
      </VStack>
    </section>
  );
}

/** 略歴の 2 列レイアウト。左右の列を独立に積む */
export function CvColumns({
  left,
  right,
  currentLabel,
  children,
}: {
  left: CvSectionData[];
  right: CvSectionData[];
  currentLabel: string;
  /** 右列の末尾に置く追加要素（リンク集など） */
  children?: React.ReactNode;
}) {
  return (
    <div className="cv-cols">
      <div className="cv-col">
        {left.map((s) => <CvSection key={s.title} section={s} currentLabel={currentLabel} />)}
      </div>
      <div className="cv-col">
        {right.map((s) => <CvSection key={s.title} section={s} currentLabel={currentLabel} />)}
        {children}
      </div>
    </div>
  );
}

/** 下層ページの冒頭（小見出し・ページタイトル・説明） */
export function PageTitle({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="container" style={{ paddingBlock: "clamp(32px, 6vw, 56px) 16px" }}>
      <VStack gap={2}>
        <span className="eyebrow">{eyebrow}</span>
        <Heading level={1} type="display-3" weight="bold">{title}</Heading>
        {children && (
          <Text as="p" color="secondary" display="block">
            <span className="lede" style={{ display: "block" }}>{children}</span>
          </Text>
        )}
      </VStack>
    </div>
  );
}

/** リンク集（About English の Links など） */
export function LinkList({ title, links, order }: { title: string; links: { label: string; href: string; external?: boolean }[]; order?: number }) {
  return (
    <section style={{ order }}>
      <VStack gap={3}>
        <SectionHeader title={title} />
        {links.map((l) => (
          <Link key={l.href} href={l.href} isExternalLink={l.external} weight="medium">
            {l.label}
          </Link>
        ))}
      </VStack>
    </section>
  );
}
