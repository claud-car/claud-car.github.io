import { describe, expect, it } from 'vitest';

import { CASE_STUDY_SLUGS, LOCALES, getContent, getCvDownloads } from '@/content';

// Guards for the rules in the brief: what the site may and may not say.
describe('content rules', () => {
  const all = LOCALES.map((locale) => [locale, JSON.stringify(getContent(locale))] as const);

  it.each(all)('%s: never contains a phone number', (_, json) => {
    // Any run of 8+ digits, possibly separated by spaces, dots or dashes, looks like a phone number.
    expect(json).not.toMatch(/\d(?:[\s.-]?\d){7,}/);
    expect(json).not.toMatch(/\+\d{2}/);
  });

  it.each(LOCALES)('%s: the profile does not tell a junior-to-senior story', (locale) => {
    expect(getContent(locale).hero.profile).not.toMatch(/junior/i);
  });

  it.each(all)('%s: Gecko is never described as a company Claudio founded', (_, json) => {
    expect(json).not.toMatch(/co-?founder|founding|software house/i);
  });

  it.each(LOCALES)('%s: Contents is a single "Frontend Developer" role since 11/2022', (locale) => {
    const contents = getContent(locale).experience.items.filter((item) => item.company === 'Contents');
    expect(contents).toHaveLength(1);
    expect(contents[0]).toMatchObject({ role: 'Frontend Developer', start: '2022-11' });
    expect(JSON.stringify(contents[0])).not.toMatch(/promot|promozion/i);
  });

  it.each([
    ['en', 'Reconcilia ADR (contract)'],
    ['it', 'Reconcilia ADR (collaborazione)'],
  ] as const)('%s: companies and dates match the CV', (locale, reconcilia) => {
    const periods = getContent(locale).experience.items.map((item) => [item.company, item.start, item.end ?? null]);
    expect(periods).toEqual([
      ['Contents', '2022-11', null],
      [reconcilia, '2026-07', null],
      ['Gecko Developers', '2022-05', '2022-10'],
      ['Nicemilk', '2021-09', '2022-04'],
    ]);
  });

  it.each(all)('%s: no "in parallel with Contents" or part-time details', (_, json) => {
    expect(json).not.toMatch(/in parallel|alongside my role|in parallelo|part-time/i);
  });

  it.each(all)('%s: no internal Contents figures beyond the CV', (_, json) => {
    // Only the CV's performance figures (37%, 28%) may appear; design-system shares and support stats stay out.
    expect(json).not.toMatch(/contents-wow-ui|\b(39|47|69|26|45)%|\b53\b|CSUP/);
  });

  it.each(LOCALES)('%s: no experience is labelled "(freelance)"', (locale) => {
    getContent(locale).experience.items.forEach((item) => expect(item.company).not.toMatch(/freelance/i));
  });

  it.each(LOCALES)('%s: the LegalTech case study names Reconcilia ADR (approved by Claudio)', (locale) => {
    const study = getContent(locale).caseStudies.items.find((item) => item.slug === 'legaltech-case-management');
    expect(study?.summary).toMatch(/Reconcilia ADR/);
  });

  it.each(LOCALES)('%s: case studies carry no confidentiality disclaimers', (locale) => {
    const studies = JSON.stringify(getContent(locale).caseStudies);
    expect(studies).not.toMatch(
      /confidential|riservat|datore di lavoro|current employer|repository is private|repository è privato/i,
    );
  });

  it('both languages have the same structure', () => {
    const [en, itContent] = LOCALES.map(getContent);
    expect(itContent!.experience.items).toHaveLength(en!.experience.items.length);
    expect(itContent!.caseStudies.items.map((s) => s.slug)).toEqual(en!.caseStudies.items.map((s) => s.slug));
    expect(en!.caseStudies.items.map((s) => s.slug)).toEqual([...CASE_STUDY_SLUGS]);
    en!.caseStudies.items.forEach((study, i) => {
      expect(itContent!.caseStudies.items[i]!.sections).toHaveLength(study.sections.length);
    });
  });

  it('offers four CVs with the page language first', () => {
    const downloads = getCvDownloads('it');
    expect(downloads.map((d) => `${d.variant}-${d.locale}`)).toEqual([
      'frontend-it',
      'frontend-en',
      'fullstack-it',
      'fullstack-en',
    ]);
  });
});
