# SEO Audit

> Date: 2026-08-21
> URL: https://www.newfie.studio/
> Scope: Full site audit (single-page application)

## Executive Summary

### Overall assessment

The site has a clean visual foundation and correct basic HTML declarations (`lang="pt-BR"`, viewport, robots), but is missing most technical SEO infrastructure and on-page optimization. The single-page architecture limits multi-topic SEO potential. The meta description is in English while the target audience is Brazilian (PT-BR). No structured data, Open Graph, canonical tags, sitemap, or robots.txt exist.

### What is working

- `<html lang="pt-BR">` correctly declared
- `<meta name="robots" content="index, follow">` allows indexing
- Responsive viewport meta tag present
- All images have alt attributes
- Contact information is crawlable (`<a href="tel:...">`, `<a href="mailto:...">`)
- Strong E-E-A-T signals: Caio Peppe credentials (PhD, MBA, professor, international experience)
- Client logos provide social proof (Cardano, Globo, SEBRAE, etc.)
- Navigation uses semantic `<nav>` with ARIA labels

### Critical issues

- No `robots.txt` or `sitemap.xml`
- No canonical tag
- No Open Graph or Twitter Card tags
- No structured data (JSON-LD)
- Meta description in English, not targeting PT-BR keywords
- No favicon
- H1 is poetic, not keyword-targeted

### Highest-value opportunities

- Rewrite meta description in PT-BR with target keywords
- Add Open Graph tags for social sharing
- Add Organization + ProfessionalService structured data
- Create `robots.txt` and `sitemap.xml`
- Add keyword-targeted H1 and H2 content

## Project Context

| Field | Value |
|---|---|
| Name | Newfie Estudio de Solucoes Corporativas |
| URL | https://www.newfie.studio/ |
| Repository | https://github.com/diogocvc/newfie |
| Framework | React + Vite + Tailwind CSS |
| Type | Single-page application |
| Language | PT-BR |
| Market | Brasil |
| Primary audience | Gestores e empresarios (medium/large companies) |
| Primary objective | Receber solicitacoes de reuniao para conhecer os servicos |
| Primary SEO objective | Ser encontrado por gestores buscando solucoes de gestao corporativa, vendas, treinamento, IA e comunicacao |

## Findings

| ID | Category | Priority | Location | Evidence | Impact | Confidence | Effort |
|---|---|---|---|---|---|---|---|
| T-01 | Technical | Critical | Project root | No `robots.txt` exists | Crawl guidance missing | High | Low |
| T-02 | Technical | Critical | Project root | No `sitemap.xml` exists | Indexing discovery impaired | High | Low |
| T-03 | Technical | Critical | `index.html` | No Open Graph tags | Social sharing shows no preview | High | Low |
| T-04 | Technical | Critical | `index.html` | No JSON-LD structured data | Missing rich results | High | Medium |
| T-05 | Technical | Critical | `index.html` | No `<link rel="canonical">` | Potential duplicate content | High | Low |
| T-06 | On-Page | Critical | `index.html:9` | Meta description in English | Wont match PT-BR queries; low CTR | High | Low |
| T-07 | Technical | High | Project root | No favicon files | Browser tab branding missing | Medium | Low |
| T-08 | Technical | High | `index.html` | No Twitter Card tags | Twitter/X sharing shows no preview | High | Low |
| T-09 | On-Page | High | `index.html:8` | Title could include more keywords | Could improve CTR | Medium | Low |
| T-10 | On-Page | High | `App.tsx:210` | H1 is poetic not keyword-targeted | Search relevance limited | High | Low |
| T-11 | Technical | Medium | `index.html:3` | `<html lang="pt-BR">` present | Correctly declared | - | - |
| T-12 | Technical | Medium | `index.html:10` | robots meta allows indexing | Correctly configured | - | - |
| T-13 | Technical | Medium | `index.html:7` | Viewport meta present | Responsive setup correct | - | - |
| T-14 | On-Page | Medium | `App.tsx:235` | H2 not keyword-targeted | Missed relevance signal | Medium | Low |
| T-15 | On-Page | Medium | `App.tsx:277` | H2 "Solution Design" in English | Mismatch with PT-BR site | Medium | Low |
| T-16 | On-Page | Medium | `App.tsx:187` | YouTube title generic | Not descriptive of video | Medium | Low |
| T-17 | Content | Medium | `App.tsx:215` | Hero copy poetic not keyword-targeted | May not match commercial intent | High | Medium |
| T-18 | Content | Medium | `App.tsx:248` | "O que fazemos" is vague | Could be more specific | Medium | Low |
| T-19 | Content | Medium | `App.tsx:260` | 3 axes listed but not expanded | Good foundation to build on | Medium | Low |
| T-20 | Internal Linking | Medium | `App.tsx:134` | Nav uses JS onClick not `<a href>` | Links not crawlable | Medium | Medium |
| T-21 | GEO/AEO | Medium | Entire project | No FAQ section | Missed AI extraction opportunity | Medium | Medium |
| T-22 | GEO/AEO | Medium | Entire project | No explicit service definitions | Machine readability limited | Medium | Low |
| T-23 | Performance | Medium | `App.tsx:184` | YouTube iframe no lazy loading | Can impact LCP | Medium | Low |
| T-24 | Performance | Medium | `App.tsx:342` | Images loaded eagerly | Could use lazy loading | Medium | Low |
| T-25 | E-E-A-T | Medium | `App.tsx:361` | Caio Peppe credentials present | Strong expertise signals | - | - |
| T-26 | E-E-A-T | Medium | `App.tsx:424` | Client logos present | Good social proof | - | - |
| T-27 | On-Page | Low | `App.tsx:342` | Image alt "Caio Pepe" only | Could include title/role | Low | Low |
| T-28 | Technical | Low | `package.json:59` | react-router unused | Unused dependency | Low | Low |
| T-29 | Architecture | Low | `App.tsx` | SPA with anchor scrolling only | Limited URL-based SEO | Medium | High |
| T-30 | Internal Linking | Low | `App.tsx:459` | Contact links are crawlable `<a>` tags | Good for contact discovery | - | - |
| T-31 | E-E-A-T | Low | `App.tsx:459` | Contact info transparent | Trust signal present | - | - |
| T-32 | E-E-A-T | Low | `App.tsx:489` | Copyright notice present | Standard practice | - | - |

## 1. Technical SEO

### Crawlability

- **robots.txt**: MISSING. No `robots.txt` exists anywhere in the project. Search engines have no crawl directives.
- **sitemap.xml**: MISSING. No `sitemap.xml` exists. Search engines must discover all content through crawling links alone.
- **Status**: The `<meta name="robots" content="index, follow">` tag in `index.html:10` correctly allows indexing.

### Indexability

- **noindex**: Not present (correct - site should be indexed).
- **canonical**: MISSING. No `<link rel="canonical">` tag. Risk of duplicate content if URL parameters or trailing slashes create variant URLs.
- **redirects**: Not applicable (single-page app).
- **status codes**: Not testable without live crawl.

### URL structure

- Single URL (`https://www.newfie.studio/`) with anchor-based sections (`#sobre`, `#solution-design`, `#os-newfies`, `#parceiros`, `#clientes`, `#contato`). Anchors are descriptive and clean.

### Metadata

- **Title**: "Newfie - Solucoes Corporativas" - Present but could include additional target keywords.
- **Description**: In English, not PT-BR. Critical mismatch with target audience.
- **H1**: "Uma proposta para lidar com o futuro no presente." - Poetic, not keyword-targeted.
- **Heading hierarchy**: H1 to H2 structure exists but headings are not search-optimized.
- **Language**: `<html lang="pt-BR">` correctly declared.

### Structured data

- MISSING. No JSON-LD, microdata, or RDFa anywhere in the project. Missing Organization, LocalBusiness, or ProfessionalService schema.

### Open Graph / Social

- MISSING. No `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:site_name` tags.
- MISSING. No `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image` tags.

### Performance indicators

- YouTube iframe embeds external content - can impact LCP.
- Large images loaded eagerly without `loading="lazy"`.
- No Core Web Vitals measurement tools detected.

### HTTPS

- Site is served over HTTPS (verified via live URL).

## 2. On-Page SEO

### Primary intent

The homepage serves as a corporate landing page. Primary intent: **commercial investigation** - presenting services to attract potential clients for consultation meetings.

### Title optimization

- Current: "Newfie - Solucoes Corporativas"
- The title includes the brand and one target keyword. Could be expanded to include additional keywords.
- Recommendation: "Newfie - Solucoes Corporativas | Gestao, Treinamento, IA e Comunicacao"

### Meta description optimization

- Current (English): "Delivers a premium, minimalist corporate website showcasing strategic consulting services with refined editorial design for sophisticated client engagement."
- Critical issue: Description is in English while the target audience is Brazilian.
- Recommendation: Rewrite in PT-BR, include target keywords, keep under 155 characters.

### Heading hierarchy

- H1 (line 210): "Uma proposta para lidar com o futuro no presente." - Not keyword-targeted.
- H2 (line 235): "Academia + Estudio + Mercado" - Not keyword-targeted.
- H2 (line 277): "Solution Design" - In English on a PT-BR site.
- H2 (line 351): "Caio Peppe" - Name as heading (acceptable for team section).
- H2 (line 382): "Integracao estrategica entre tecnologia, branding e inteligencia aplicada." - Good but could be stronger.
- H2 (line 418): "Ja desbravaram com a gente" - Good, conversational.
- H2 (line 452): "Be a Newfie" - In English on a PT-BR site.

### Content quality

- Hero section is philosophical/poetic - may not match commercial search intent.
- "O que fazemos" section is concise but vague - could be expanded with specific services.
- "Como fazemos" section lists 3 axes (human resources, process redesign, tech integration) - good foundation.
- Partner section describes specific services (LLM PoCs, dashboards, branding) - good specificity.
- Caio Peppe section provides strong credentials (PhD, MBA, professor, international experience) - excellent E-E-A-T.
- Client section displays recognizable brand logos - strong social proof.

### Internal links

- Navigation links use JavaScript `scrollToSection()` with onClick handlers - not using `<a href="#...">` for crawlable links.
- Contact section has crawlable `<a>` tags for phone, email, and LinkedIn - good.

## 3. Information Architecture

- Single-page application with all content on one URL.
- Sections are logically organized: Sobre, Solution Design, Os Newfies, Parceiros, Clientes, Contato.
- No multi-page expansion detected - all content is in `App.tsx`.
- `react-router` is installed but unused (dependency bloat).

## 4. Internal Linking

- Navigation provides smooth scrolling to section anchors.
- Links are functional but use JavaScript onClick instead of `<a href="#...">` - not crawlable by search engines.
- Contact links (phone, email, LinkedIn) are proper crawlable `<a>` tags.

## 5. Content and Search Intent

### Intent classification

- Primary: **Commercial investigation** - the site presents services to attract corporate clients.
- Secondary: **Navigational** - branded searches for "Newfie".

### Keyword alignment

- Target keywords from SEO-PROJECT.md: gestao corporativa, vendas, treinamento, IA, comunicacao.
- Current content does not explicitly target these keywords in headings or body text.
- The 3-axis description (human resources, process redesign, tech integration) aligns with the business but uses different terminology.

### Content gaps

- No dedicated services page with detailed descriptions.
- No blog or content hub for long-tail keyword capture.
- No FAQ section addressing common client questions.
- No case studies or detailed client success stories.
- No pricing information (noted as a potential future need).

## 6. Structured Data

- No structured data exists anywhere in the project.
- Recommended schemas: Organization, ProfessionalService, LocalBusiness, Person (for Caio Peppe), BreadcrumbList.

## 7. Performance

- YouTube iframe embeds external video content - can impact Largest Contentful Paint (LCP).
- Large images (solution design diagram, Caio Peppe photo, contact background) loaded eagerly without `loading="lazy"`.
- No Core Web Vitals measurement tools or analytics detected.
- Vite build output is clean (single JS + CSS bundle).

## 8. E-E-A-T / Authority

### Experience

- Caio Peppe credentials demonstrate extensive experience: PhD, MBA, professor, international project management (Brazil, Angola, Canada, USA).

### Expertise

- Credentials explicitly listed: PhD in Political History (UPF), MBA (UFPE), professor at graduate and post-graduate levels.

### Authoritativeness

- Client logos from recognized brands: Cardano, Cartesi, Einstein, Fractal, Globo, Moura, Realio, SEBRAE, UNIFTEC, UNISA, Yazigi.
- Partner companies: Acelerai (AI/tech), Contra (branding/communication).

### Trustworthiness

- Transparent contact information: phone/WhatsApp, email, LinkedIn.
- Copyright notice present.
- HTTPS enabled.

## 9. GEO / AEO

- No FAQ section - missed opportunity for AI answer extraction.
- No explicit, self-contained definitions of services.
- No structured data that would help AI systems understand the business.
- Content uses poetic language that may be harder for AI systems to parse and extract factual information.

## 10. Competitive / Search Opportunities

- Target queries (from SEO-PROJECT.md): gestao corporativa, treinamento empresarial, consultoria em IA, redesenho de processos, integracao tecnologica.
- No competitor analysis possible without web search access.
- The site currently has limited content depth for competitive keyword targeting.

## Assumptions

1. The site is deployed at `https://www.newfie.studio/`
2. The repository is at `https://github.com/diogocvc/newfie`
3. The site is a single-page React application built with Vite + Tailwind
4. The primary target market is Brazilian companies (medium/large)
5. The site is currently live and indexed by Google

## Limitations

1. Cannot run Lighthouse or Core Web Vitals tests without browser access
2. Cannot check actual Google Search Console data
3. Cannot verify crawl budget or indexing status
4. Cannot access competitor analysis data without web search
5. The site is a SPA - search engine rendering may differ from source HTML
6. Cannot verify if the site has been submitted to Google Search Console
