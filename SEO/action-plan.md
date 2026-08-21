# SEO Action Plan

> Date: 2026-08-21
> URL: https://www.newfie.studio/

## Summary

This action plan addresses 32 SEO findings across technical, on-page, content, structured data, performance, and GEO/AEO categories. The plan is organized into 4 priority tiers. P0 items are critical quick wins that establish the technical SEO foundation. P1 items improve on-page optimization. P2 items add structured data and content depth. P3 items are longer-term opportunities.

## Priority Matrix

| ID | Priority | Category | Action | Location | Impact | Confidence | Effort | Score | Status |
|---|---|---|---|---|---|---|---|---|---|
| A-01 | P0 | Technical | Create robots.txt | public/robots.txt | High | High | Low | 9 | Pending |
| A-02 | P0 | Technical | Create sitemap.xml | public/sitemap.xml | High | High | Low | 9 | Pending |
| A-03 | P0 | Technical | Add canonical tag | index.html | High | High | Low | 9 | Pending |
| A-04 | P0 | Technical | Add Open Graph tags | index.html | High | High | Low | 9 | Pending |
| A-05 | P0 | Technical | Add Twitter Card tags | index.html | High | High | Low | 9 | Pending |
| A-06 | P0 | On-Page | Rewrite meta description in PT-BR | index.html:9 | High | High | Low | 9 | Pending |
| A-07 | P0 | Technical | Add favicon | public/ | Medium | High | Low | 7 | Pending |
| A-08 | P1 | On-Page | Rewrite H1 with target keywords | App.tsx:210 | High | High | Low | 8 | Pending |
| A-09 | P1 | On-Page | Translate English headings to PT-BR | App.tsx:277,452 | Medium | High | Low | 7 | Pending |
| A-10 | P1 | On-Page | Improve YouTube embed title | App.tsx:187 | Medium | High | Low | 7 | Pending |
| A-11 | P1 | Performance | Add lazy loading to images | App.tsx:342,446 | Medium | Medium | Low | 6 | Pending |
| A-12 | P1 | Performance | Lazy load YouTube embed | App.tsx:184 | Medium | Medium | Low | 6 | Pending |
| A-13 | P2 | Structured Data | Add Organization JSON-LD | index.html | High | Medium | Medium | 7 | Pending |
| A-14 | P2 | GEO/AEO | Add explicit service definitions | App.tsx | Medium | Medium | Medium | 5 | Pending |
| A-15 | P2 | GEO/AEO | Add FAQ section | App.tsx | Medium | Medium | Medium | 5 | Pending |
| A-16 | P2 | Content | Expand "O que fazemos" with specific services | App.tsx:248 | Medium | Medium | Low | 6 | Pending |
| A-17 | P3 | Internal Linking | Use `<a href>` for navigation links | App.tsx:134 | Low | Medium | Medium | 4 | Pending |
| A-18 | P3 | Technical | Remove unused react-router dependency | package.json | Low | High | Low | 5 | Pending |
| A-19 | P3 | Performance | Add analytics (GA4 or Plausible) | index.html | Medium | High | Medium | 6 | Pending |
| A-20 | P3 | E-E-A-T | Add author structured data for Caio Peppe | index.html | Medium | Medium | Medium | 5 | Pending |

## P0 - Critical

These items establish the minimum technical SEO foundation. All are quick wins (low effort, high impact).

### A-01: Create robots.txt

- **File**: `public/robots.txt`
- **Content**: Allow all user agents, point to sitemap
- **Impact**: Provides crawl directives to search engines
- **Effort**: Low (new file)

### A-02: Create sitemap.xml

- **File**: `public/sitemap.xml`
- **Content**: Single URL entry for `https://www.newfie.studio/` with lastmod
- **Impact**: Helps search engines discover and index the page
- **Effort**: Low (new file)

### A-03: Add canonical tag

- **File**: `index.html`
- **Action**: Add `<link rel="canonical" href="https://www.newfie.studio/">` in `<head>`
- **Impact**: Prevents potential duplicate content issues
- **Effort**: Low (one line)

### A-04: Add Open Graph tags

- **File**: `index.html`
- **Action**: Add `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:site_name` meta tags
- **Impact**: Enables rich previews when shared on Facebook, LinkedIn, WhatsApp, etc.
- **Effort**: Low (add meta tags)

### A-05: Add Twitter Card tags

- **File**: `index.html`
- **Action**: Add `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image` meta tags
- **Impact**: Enables rich previews when shared on Twitter/X
- **Effort**: Low (add meta tags)

### A-06: Rewrite meta description in PT-BR

- **File**: `index.html:9`
- **Current**: "Delivers a premium, minimalist corporate website showcasing strategic consulting services with refined editorial design for sophisticated client engagement."
- **Recommended**: "Estudio de solucoes corporativas especializado em gestao, treinamento, IA e comunicacao para empresas de medio e grande porte. Agende uma reuniao."
- **Impact**: Matches PT-BR search queries; improves click-through rate
- **Effort**: Low (change one meta tag)

### A-07: Add favicon

- **Files**: `public/favicon.ico`, `public/favicon.png`, `public/apple-touch-icon.png`
- **Impact**: Browser tab branding, trust signal
- **Effort**: Low (add static files)

## P1 - High Impact

These items improve on-page optimization for existing content.

### A-08: Rewrite H1 with target keywords

- **File**: `App.tsx:210`
- **Current**: "Uma proposta para lidar com o futuro no presente."
- **Recommended**: Include target keywords like "solucoes corporativas" or "gestao empresarial"
- **Impact**: Primary heading becomes keyword-targeted
- **Effort**: Low (change text)

### A-09: Translate English headings to PT-BR

- **Files**: `App.tsx:277` (Solution Design), `App.tsx:452` (Be a Newfie)
- **Impact**: Consistency with PT-BR site language
- **Effort**: Low (change text)

### A-10: Improve YouTube embed title

- **File**: `App.tsx:187`
- **Current**: `title="YouTube video player"`
- **Recommended**: Descriptive title matching actual video content
- **Impact**: Better accessibility and SEO signal
- **Effort**: Low (change attribute)

### A-11: Add lazy loading to images

- **Files**: `App.tsx:342` (Caio Peppe photo), `App.tsx:446` (contact background)
- **Action**: Add `loading="lazy"` attribute to below-the-fold images
- **Impact**: Improves LCP by deferring non-critical image loading
- **Effort**: Low (add attribute)

### A-12: Lazy load YouTube embed

- **File**: `App.tsx:184`
- **Action**: Replace iframe with thumbnail + click-to-load pattern, or use `loading="lazy"` if supported
- **Impact**: Improves LCP by deferring external content loading
- **Effort**: Low (modify embed pattern)

## P2 - Important

These items add structured data and content depth.

### A-13: Add Organization JSON-LD

- **File**: `index.html`
- **Action**: Add `<script type="application/ld+json">` with Organization schema including name, URL, logo, contact info, social links
- **Impact**: Enables rich results (Knowledge Panel, organization info in search)
- **Effort**: Medium (add structured data block)

### A-14: Add explicit service definitions

- **File**: `App.tsx`
- **Action**: Expand "O que fazemos" section with specific, keyword-rich service descriptions
- **Impact**: Improves machine readability and search relevance
- **Effort**: Medium (expand content)

### A-15: Add FAQ section

- **File**: `App.tsx`
- **Action**: Add a FAQ section with common client questions and direct answers
- **Impact**: Missed opportunity for AI answer extraction; FAQ rich results
- **Effort**: Medium (add new section)

### A-16: Expand "O que fazemos"

- **File**: `App.tsx:248`
- **Action**: Expand with specific examples of services and outcomes
- **Impact**: More content depth for search engines
- **Effort**: Low (expand existing text)

## P3 - Opportunities

These items are longer-term improvements.

### A-17: Use anchor links for navigation

- **File**: `App.tsx:134`
- **Action**: Use `<a href="#section">` instead of (or in addition to) JavaScript onClick
- **Impact**: Links become crawlable by search engines
- **Effort**: Medium (refactor navigation)

### A-18: Remove unused react-router

- **File**: `package.json:59`
- **Action**: Remove `react-router` from dependencies
- **Impact**: Reduces bundle size slightly; removes dependency bloat
- **Effort**: Low (remove dependency)

### A-19: Add analytics

- **File**: `index.html` or via head management
- **Action**: Add Google Analytics 4, Plausible, or Fathom tracking
- **Impact**: Enables measurement of SEO impact
- **Effort**: Medium (add tracking script)

### A-20: Add author structured data

- **File**: `index.html`
- **Action**: Add Person schema for Caio Peppe with credentials and social links
- **Impact**: Strengthens E-E-A-T signals in structured data
- **Effort**: Medium (add structured data block)

## Dependencies

- A-04 and A-05 (OG/Twitter tags) require an OG image to be effective. Consider creating a social sharing image.
- A-13 (Organization JSON-LD) benefits from having a logo URL and social media profiles.
- A-19 (analytics) should be implemented before or alongside other changes to measure impact.

## Success Criteria

- All P0 items implemented and validated
- robots.txt returns 200 status
- sitemap.xml is valid and accessible
- Meta description is in PT-BR and under 155 characters
- Open Graph tags render correctly in social sharing preview tools
- Structured data validates in Google Rich Results Test
- No new critical issues introduced

## Items Requiring Approval

- A-06 (meta description rewrite): Requires approval of new PT-BR copy
- A-08 (H1 rewrite): Requires approval of new heading text
- A-09 (heading translations): Requires approval of PT-BR translations
- A-15 (FAQ section): Requires content for FAQ questions and answers
- A-19 (analytics): Requires choice of analytics provider and consent considerations
