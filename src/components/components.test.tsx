import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { getContent } from '@/content';

import { CaseStudyCards } from './CaseStudyCards/CaseStudyCards';
import { ContactLinks } from './ContactLinks/ContactLinks';
import { CvDownloads } from './CvDownloads/CvDownloads';
import { ExperienceList } from './ExperienceList/ExperienceList';
import { Hero } from './Hero/Hero';
import { Section } from './Section/Section';
import { SiteHeader } from './SiteHeader/SiteHeader';

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    prefetch: _prefetch,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
    prefetch?: boolean;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const en = getContent('en');
const it_ = getContent('it');

describe('Hero', () => {
  it('shows name, title and an accessible photo', () => {
    render(<Hero content={en} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Claudio Carchietti' })).toBeInTheDocument();
    expect(screen.getByText('Senior Frontend Developer')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: en.ui.photoAlt })).toBeInTheDocument();
  });
});

describe('ContactLinks', () => {
  it('links to email, LinkedIn and GitHub, with external links in a new tab', () => {
    render(<ContactLinks content={en} variant="buttons" />);
    expect(screen.getByRole('link', { name: /email/i })).toHaveAttribute('href', 'mailto:claudiocarchietti@gmail.com');
    const github = screen.getByRole('link', { name: /github/i });
    expect(github).toHaveAttribute('href', 'https://github.com/claud-car');
    expect(github).toHaveAttribute('target', '_blank');
    expect(github).toHaveAttribute('rel', 'noopener noreferrer');
    expect(github).toHaveAccessibleName(/opens in a new tab/);
  });
});

describe('Section', () => {
  it('labels the section with its "//" heading, hiding the prefix from screen readers', () => {
    render(
      <Section id="about" title="About">
        <p>Body</p>
      </Section>,
    );
    expect(screen.getByRole('region', { name: 'About' })).toHaveAttribute('id', 'about');
  });
});

describe('ExperienceList', () => {
  it('renders the four roles with machine-readable dates', () => {
    render(<ExperienceList content={en} />);
    const items = screen.getAllByRole('article');
    expect(items).toHaveLength(4);
    expect(within(items[0]!).getByRole('heading', { name: /Frontend Developer · Contents/ })).toBeInTheDocument();
    expect(within(items[0]!).getByText('11/2022')).toHaveAttribute('datetime', '2022-11');
  });
});

describe('CaseStudyCards', () => {
  it('links each case study in the page language', () => {
    render(<CaseStudyCards content={it_} />);
    expect(screen.getByRole('link', { name: it_.caseStudies.items[0]!.title })).toHaveAttribute(
      'href',
      '/it/case-studies/generative-ai-saas-frontend/',
    );
  });
});

describe('CvDownloads', () => {
  it('offers four PDF downloads with descriptive names', () => {
    render(<CvDownloads content={en} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(4);
    expect(screen.getByRole('link', { name: /Download Frontend CV, English/ })).toHaveAttribute(
      'href',
      '/cv/Claudio_Carchietti_CV_Frontend_EN.pdf',
    );
    links.forEach((link) => expect(link).toHaveAttribute('download'));
  });
});

describe('SiteHeader', () => {
  it('uses in-page anchors on the home page and switches language', () => {
    render(<SiteHeader content={en} alternateHref="/it/" isHome />);
    expect(screen.getByRole('link', { name: 'Experience' })).toHaveAttribute('href', '#experience');
    expect(screen.getByRole('link', { name: /Language: .*Italiano/ })).toHaveAttribute('href', '/it/');
  });

  it('links back to the home sections from other pages', () => {
    render(<SiteHeader content={en} alternateHref="/it/case-studies/x/" isHome={false} />);
    expect(screen.getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '/en/#skills');
  });
});
