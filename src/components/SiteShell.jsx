'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AboutPage } from './AboutPage/AboutPage';
import { AboutSection } from './AboutSection/AboutSection';
import { AccessoriesSection } from './AccessoriesSection/AccessoriesSection';
import { AdminPage } from './AdminPage/AdminPage';
import { ArticleReader } from './ArticleReader/ArticleReader';
import { BlogsPage } from './BlogsPage/BlogsPage';
import { BlogsPreviewSection } from './BlogsPreviewSection/BlogsPreviewSection';
import { BrandsPartsSection } from './BrandsPartsSection/BrandsPartsSection';
import { BrochureTab } from './BrochureTab/BrochureTab';
import { Button } from './Button/Button';
import { ClientelePage } from './ClientelePage/ClientelePage';
import { ComparisonTable } from './ComparisonTable/ComparisonTable';
import { ContactFooter } from './ContactFooter/ContactFooter';
import { ContactPage } from './ContactPage/ContactPage';
import { EnquiryCtaSection } from './EnquiryCtaSection/EnquiryCtaSection';
import { FaqAccordion } from './FaqAccordion/FaqAccordion';
import { GalleryPage } from './GalleryPage/GalleryPage';
import { Hero } from './Hero/Hero';
import { ChevronLeftIcon } from './Icons';
import { IndustryGrid } from './IndustryGrid/IndustryGrid';
import { InfoPage } from './InfoPage/InfoPage';
import { ManufacturingSection } from './ManufacturingSection/ManufacturingSection';
import { Navbar } from './Navbar/Navbar';
import { OilsSection } from './OilsSection/OilsSection';
import { PlantAirGuideSection } from './PlantAirGuideSection/PlantAirGuideSection';
import { ProcessSteps } from './ProcessSteps/ProcessSteps';
import { ProductRangeSection } from './ProductRangeSection/ProductRangeSection';
import { ProductSpotlight } from './ProductSpotlight/ProductSpotlight';
import { ProductsPage } from './ProductsPage/ProductsPage';
import { PurchaseValueSection } from './PurchaseValueSection/PurchaseValueSection';
import { RequirementSelector } from './RequirementSelector/RequirementSelector';
import { SparePartsSection } from './SparePartsSection/SparePartsSection';
import { StatsStrip } from './StatsStrip/StatsStrip';
import { SystemMarquee } from './SystemMarquee/SystemMarquee';
import { VideoModal } from './VideoModal/VideoModal';
import { VideoShowcaseSection } from './VideoShowcaseSection/VideoShowcaseSection';
import { WhatsAppButton } from './WhatsAppButton/WhatsAppButton';
import { WhyChooseUsPage } from './WhyChooseUsPage/WhyChooseUsPage';
import { WhyChooseUsSection } from './WhyChooseUsSection/WhyChooseUsSection';
import { blogsData } from '../data/blogsData';
import { machineSections } from '../data/machineSections';
import { siteConfig } from '../data/siteConfig';
import { initSiteAnimations } from '../utils/animations';
import { fetchPublicSite } from '../utils/api';

function findRouteNode(items, pathname) {
  for (const item of items) {
    if (item.href === pathname) return item;
    if (Array.isArray(item.children)) {
      const childMatch = findRouteNode(item.children, pathname);
      if (childMatch) return childMatch;
    }
  }
  return null;
}

const PAGE_TITLES = {
  home: 'SERAC Air India Pvt. Ltd. | Advanced Compressed Air Solutions',
  about: 'About Us | SERAC Air India Pvt. Ltd.',
  products: 'Products Catalog | SERAC Air India Pvt. Ltd.',
  'spare-parts': 'Screw Compressor Spare Parts | SERAC Air India Pvt. Ltd.',
  industries: 'Industries We Serve | SERAC Air India Pvt. Ltd.',
  clientele: 'Parts Available For & Clientele | SERAC Air India Pvt. Ltd.',
  blogs: 'Technical Guides & Blogs | SERAC Air India Pvt. Ltd.',
  gallery: 'Equipment & Video Gallery | SERAC Air India Pvt. Ltd.',
  contact: 'Contact & Enquire | SERAC Air India Pvt. Ltd.',
  admin: 'Admin Dashboard | SERAC Air India Pvt. Ltd.',
  'not-found': 'Page Not Found | SERAC Air India Pvt. Ltd.',
};

function resolvePageId(pathname, navigation) {
  if (pathname === '/' || pathname === '') return 'home';
  const matched = findRouteNode(navigation, pathname);
  if (matched?.pageId) return matched.pageId;
  if (pathname === '/contact') return 'contact';
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return 'admin';
  if (pathname === '/industries') return 'industries';
  if (pathname === '/clientele') return 'clientele';
  if (pathname === '/blogs') return 'blogs';
  if (pathname === '/gallery') return 'gallery';
  if (pathname === '/spare-parts' || pathname === '/products/spare-parts') return 'spare-parts';
  if (pathname.startsWith('/products')) return 'products';
  if (pathname === '/why-choose-us' || pathname === '/about/why-choose-us') return 'why-choose-us';
  if (pathname.startsWith('/about')) return 'about';
  return 'not-found';
}

export function SiteShell({ initialSite = null }) {
  const router = useRouter();
  const pathname = usePathname() || '/';
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedProductCategory, setSelectedProductCategory] = useState('all');
  const [enquiryDraft, setEnquiryDraft] = useState({ product: '', note: '' });
  const [activeArticle, setActiveArticle] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [apiSite, setApiSite] = useState(initialSite);
  const pendingScrollIdRef = useRef(null);

  const loadPublicSite = useCallback(() => {
    fetchPublicSite()
      .then((data) => {
        if (data && typeof data === 'object') setApiSite(data);
      })
      .catch(() => {
        // Retain current state on transient errors
      });
  }, []);

  useEffect(() => {
    if (!initialSite) loadPublicSite();
  }, [initialSite, loadPublicSite]);

  useEffect(() => {
    const matched = findRouteNode(siteConfig.navigation, pathname);
    if (matched?.productCategoryId) {
      setSelectedProductCategory(matched.productCategoryId);
    } else if (pathname === '/products') {
      setSelectedProductCategory('all');
    }

    const targetId = pendingScrollIdRef.current;
    if (targetId) {
      pendingScrollIdRef.current = null;
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [pathname]);

  const handleNavigate = useCallback(
    (event, href) => {
      if (!href) return;
      if (
        event?.metaKey ||
        event?.ctrlKey ||
        event?.shiftKey ||
        event?.altKey ||
        (event?.button !== undefined && event.button !== 0) ||
        href.startsWith('http') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:')
      ) {
        return;
      }

      event?.preventDefault();
      const matched = findRouteNode(siteConfig.navigation, href);
      if (matched?.productCategoryId) {
        setSelectedProductCategory(matched.productCategoryId);
      } else if (href === '/products') {
        setSelectedProductCategory('all');
      }

      if (matched?.sectionId) {
        if (href !== pathname) {
          pendingScrollIdRef.current = matched.sectionId;
          router.push(href);
        } else {
          document.getElementById(matched.sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      if (href !== pathname) {
        router.push(href);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [pathname, router]
  );

  const handleEnquire = useCallback(
    (event, productOption = '', noteText = '') => {
      setEnquiryDraft({ product: productOption, note: noteText });
      handleNavigate(event, '/contact');
    },
    [handleNavigate]
  );

  const activePage = resolvePageId(pathname, siteConfig.navigation);

  const apiSettings = apiSite?.settings || {};
  const mergedCompany = {
    ...siteConfig.company,
    ...(apiSettings.company || {}),
    footerAbout: apiSettings.footer?.about || siteConfig.company.footerAbout,
  };
  const mergedContact = {
    ...siteConfig.contact,
    ...(apiSettings.contact || {}),
    whatsappHref: apiSettings.contact?.whatsappNumber
      ? `https://wa.me/${String(apiSettings.contact.whatsappNumber).replace(/\D/g, '')}`
      : siteConfig.contact.whatsappHref,
  };
  const mergedHero = apiSettings.hero
    ? {
        ...siteConfig.hero,
        foregroundImage: apiSettings.hero.foregroundImage
          ? {
              ...(siteConfig.hero.foregroundImage || {}),
              src: apiSettings.hero.foregroundImage,
              alt: siteConfig.hero.foregroundImage?.alt || 'SERAC screw air compressors',
            }
          : siteConfig.hero.foregroundImage,
        slides: [
          {
            ...siteConfig.hero.slides[0],
            eyebrow: apiSettings.hero.eyebrow || siteConfig.hero.slides[0].eyebrow,
            headlineLine1: apiSettings.hero.headlineLine1 || siteConfig.hero.slides[0].headlineLine1,
            headlineLine2: apiSettings.hero.headlineLine2 || siteConfig.hero.slides[0].headlineLine2,
            subtext: apiSettings.hero.subtext || siteConfig.hero.slides[0].subtext,
            primaryCta: {
              label: apiSettings.hero.primaryCtaLabel || siteConfig.hero.slides[0].primaryCta.label,
              href: apiSettings.hero.primaryCtaHref || siteConfig.hero.slides[0].primaryCta.href,
            },
            secondaryCta: {
              label: apiSettings.hero.secondaryCtaLabel || siteConfig.hero.slides[0].secondaryCta.label,
              href: apiSettings.hero.secondaryCtaHref || siteConfig.hero.slides[0].secondaryCta.href,
            },
            tagline: {
              prefix: apiSettings.hero.taglinePrefix || siteConfig.hero.slides[0].tagline.prefix,
              highlight: apiSettings.hero.taglineHighlight || siteConfig.hero.slides[0].tagline.highlight,
            },
          },
        ],
      }
    : siteConfig.hero;
  const mergedStats =
    Array.isArray(apiSettings.stats) && apiSettings.stats.length > 0
      ? apiSettings.stats
      : machineSections.statsStrip;
  const mergedMachineCatalog =
    Array.isArray(apiSite?.machines) && apiSite.machines.length > 0
      ? {
          ...machineSections.machineCatalog,
          items: apiSite.machines.map((m) => {
            const fallback = machineSections.machineCatalog.items.find((f) => f.id === m.id);
            return {
              ...m,
              image: {
                src: m.image || fallback?.image?.src || '',
                alt: m.imageAlt || fallback?.image?.alt || m.title,
                width: fallback?.image?.width || 480,
                height: fallback?.image?.height || 360,
              },
            };
          }),
        }
      : machineSections.machineCatalog;
  const mergedSpares =
    Array.isArray(apiSite?.spareParts) && apiSite.spareParts.length > 0
      ? {
          ...siteConfig.screwCompressorSpares,
          items: apiSite.spareParts.map((sp) => {
            const fallback = siteConfig.screwCompressorSpares.items.find((f) => f.id === sp.id);
            return {
              id: sp.id,
              name: sp.name,
              role: sp.category || '',
              benefit: sp.description || '',
              serviceHint: [sp.brand, sp.partNumber].filter(Boolean).join(' · '),
              image: sp.image || fallback?.image || '',
              width: fallback?.width || 240,
              height: fallback?.height || 240,
            };
          }),
        }
      : siteConfig.screwCompressorSpares;
  const mergedOils =
    Array.isArray(apiSite?.oils) && apiSite.oils.length > 0
      ? {
          ...siteConfig.compressorOils,
          items: apiSite.oils.map((oil) => {
            const fallback = siteConfig.compressorOils.items.find((f) => f.id === oil.id);
            return {
              id: oil.id,
              tabLabel: oil.tabLabel || oil.name,
              title: oil.name,
              subtitle: oil.subtitle || '',
              volume: oil.packSize || '',
              partNo: oil.partNo || '',
              mrp: oil.mrp || '',
              workingLife: oil.workingLife || '',
              warning: oil.warning || '',
              photo: {
                src: oil.image || fallback?.photo?.src || '',
                alt: oil.name,
                width: 251,
                height: 248,
              },
              labelImage:
                oil.labelImage || fallback?.labelImage?.src
                  ? {
                      src: oil.labelImage || fallback?.labelImage?.src || '',
                      alt: `${oil.name} specification label`,
                      width: 251,
                      height: 248,
                    }
                  : null,
              features: Array.isArray(oil.features) ? oil.features : [],
              enquiryProduct: oil.enquiryProduct || oil.name,
            };
          }),
        }
      : siteConfig.compressorOils;
  const mergedBrands =
    Array.isArray(apiSite?.brands) && apiSite.brands.length > 0
      ? {
          ...siteConfig.brandParts,
          allBrands: apiSite.brands.map((b) => b.name),
          brandLogos: apiSite.brands.map((b) => {
            const fallback = (siteConfig.brandParts.brandLogos || []).find(
              (f) => f.name.toLowerCase() === b.name.toLowerCase()
            );
            // Prefer dedicated cropped individual logo when DB still stores old collage card
            const isOldCollage = typeof b.logo === 'string' && b.logo.includes('/uploads/brand-');
            return {
              id: b.id,
              name: b.name,
              logo: (!isOldCollage && b.logo) || fallback?.logo || '',
            };
          }),
        }
      : siteConfig.brandParts;
  const mergedManufacturing =
    Array.isArray(apiSite?.manufacturing) && apiSite.manufacturing.length > 0
      ? {
          ...siteConfig.manufacturingGallery,
          items: apiSite.manufacturing.map((mf) => {
            const fallback = siteConfig.manufacturingGallery.items.find((f) => f.id === mf.id);
            return {
              id: mf.id,
              caption: mf.caption,
              tag: mf.tag,
              image: mf.image || fallback?.image || '',
              alt: mf.alt || mf.caption,
              width: 195,
              height: 192,
            };
          }),
        }
      : siteConfig.manufacturingGallery;

  const mergedAbout = apiSettings.about
    ? {
        ...siteConfig.about,
        ...apiSettings.about,
        stats: mergedStats.slice(0, 3).map((s) => ({
          id: s.id,
          value: `${s.prefix || ''}${s.target}${s.suffix || ''}`,
          label: s.label,
        })),
      }
    : siteConfig.about;

  const mergedFaq = apiSettings.faqs
    ? { ...machineSections.faqAccordion, ...apiSettings.faqs }
    : machineSections.faqAccordion;

  const mergedIndustries = apiSettings.industries
    ? { ...machineSections.industriesGrid, ...apiSettings.industries }
    : machineSections.industriesGrid;

  const mergedWhyChooseUs = apiSettings.whyChooseUs
    ? { ...siteConfig.whyChooseUs, ...apiSettings.whyChooseUs }
    : siteConfig.whyChooseUs;

  const mergedAccessories = apiSettings.accessories
    ? {
        ...siteConfig.accessoriesSection,
        ...apiSettings.accessories,
        items: (apiSettings.accessories.items || []).map((acc) => {
          const fallback = siteConfig.accessoriesSection.items.find((f) => f.id === acc.id);
          return {
            ...acc,
            image: acc.image || fallback?.image || '',
            width: fallback?.width || 1024,
            height: fallback?.height || 1024,
          };
        }),
      }
    : siteConfig.accessoriesSection;

  const mergedBlogs = apiSettings.blogs
    ? {
        ...blogsData,
        eyebrow: apiSettings.blogs.eyebrow || blogsData.eyebrow,
        heading: apiSettings.blogs.heading || blogsData.heading,
        subheading: apiSettings.blogs.subheading || blogsData.subheading,
        articles: (apiSettings.blogs.articles || []).map((art, idx) => {
          const fallback = blogsData.articles.find((f) => f.id === art.id) || blogsData.articles[idx];
          return {
            ...(fallback || {}),
            id: art.id || `blog-${idx + 1}`,
            code: String(idx + 1).padStart(2, '0'),
            tag: art.tag || fallback?.tag || 'Guide',
            categoryId: art.categoryId || fallback?.categoryId || 'compressors',
            readTime: art.readTime || fallback?.readTime || '3 min read',
            title: art.title || fallback?.title || '',
            summary: art.summary || fallback?.summary || '',
            paragraphs: art.body
              ? art.body.split('\n').map((p) => p.trim()).filter(Boolean)
              : fallback?.paragraphs || [],
            image: art.image
              ? { src: art.image, alt: art.title || 'Article', width: 1200, height: 720 }
              : fallback?.image || blogsData.bannerImage,
            takeaways: Array.isArray(art.takeaways) ? art.takeaways : fallback?.takeaways || [],
            recommendedProducts: fallback?.recommendedProducts || [],
            enquiryProduct: art.enquiryProduct || fallback?.enquiryProduct || 'Screw Air Compressor Spare Parts',
          };
        }),
      }
    : blogsData;

  // Sync /products catalog dynamically with live DB rows (keeping Air Dryers & Storage categories intact)
  const mergedProductCatalog = {
    ...siteConfig.productCatalog,
    categories: siteConfig.productCatalog.categories.map((cat) => {
      if (cat.id === 'screw-compressors' && Array.isArray(apiSite?.machines) && apiSite.machines.length > 0) {
        return {
          ...cat,
          items: apiSite.machines.map((m) => {
            const fallback = cat.items.find((f) => f.id === m.id || f.name.includes(m.title.slice(0, 12)));
            return {
              id: m.id,
              name: m.title,
              info: m.description,
              image: m.image || fallback?.image || '',
              width: fallback?.width || 480,
              height: fallback?.height || 360,
              enquiryProduct: m.enquiryProduct || m.title,
            };
          }),
        };
      }
      if (cat.id === 'spare-parts' && Array.isArray(apiSite?.spareParts) && apiSite.spareParts.length > 0) {
        return {
          ...cat,
          items: apiSite.spareParts.map((sp) => {
            const fallback = cat.items.find((f) => f.name.toLowerCase() === sp.name.toLowerCase());
            return {
              id: sp.id,
              name: sp.name,
              info: sp.description || [sp.category, sp.brand, sp.partNumber].filter(Boolean).join(' · '),
              image: sp.image || fallback?.image || '',
              width: fallback?.width || 240,
              height: fallback?.height || 240,
              enquiryProduct: sp.name,
            };
          }),
        };
      }
      if (cat.id === 'compressor-oils' && Array.isArray(apiSite?.oils) && apiSite.oils.length > 0) {
        return {
          ...cat,
          items: apiSite.oils.map((oil) => {
            const fallback = cat.items.find((f) => f.id === oil.id || f.name.toLowerCase().includes(oil.name.toLowerCase().slice(0, 10)));
            return {
              id: oil.id,
              name: `${oil.name}${oil.packSize ? ` (${oil.packSize})` : ''}`,
              info: [oil.partNo ? `Part No. ${oil.partNo}` : '', oil.mrp ? `MRP ${oil.mrp}` : '', oil.workingLife].filter(Boolean).join(' · '),
              image: oil.image || fallback?.image || '',
              width: 251,
              height: 248,
              enquiryProduct: oil.enquiryProduct || oil.name,
            };
          }),
        };
      }
      if (cat.id === 'manufacturing' && Array.isArray(apiSite?.manufacturing) && apiSite.manufacturing.length > 0) {
        return {
          ...cat,
          items: apiSite.manufacturing.map((mf) => {
            const fallback = cat.items.find((f) => f.id === mf.id);
            return {
              id: mf.id,
              name: mf.caption,
              info: mf.tag,
              image: mf.image || fallback?.image || '',
              width: 195,
              height: 192,
              enquiryProduct: 'Screw Air Compressor Spare Parts',
            };
          }),
        };
      }
      if (cat.id === 'accessories') {
        return {
          ...cat,
          items: mergedAccessories.items.map((acc) => ({
            id: acc.id,
            name: acc.name,
            info: 'Compressed air system accessory.',
            image: acc.image,
            width: acc.width || 1024,
            height: acc.height || 1024,
            enquiryProduct: acc.name,
          })),
        };
      }
      return cat;
    }),
  };

  useEffect(() => {
    const seo = apiSettings.seo?.[activePage];
    document.title = seo?.title || PAGE_TITLES[activePage] || PAGE_TITLES.home;
    if (seo?.description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', seo.description);
    }
  }, [activePage, apiSettings.seo]);

  useEffect(() => {
    const mainNode = document.getElementById('main-content') || document;
    return initSiteAnimations(mainNode);
  }, [activePage]);

  const whyChooseUsPageData = {
    ...mergedWhyChooseUs,
    highlights: mergedAbout.stats,
    items: mergedWhyChooseUs.items.map((item, idx) => ({
      ...item,
      number: String(idx + 1).padStart(2, '0'),
    })),
    ctaLabel: 'Explore Products',
    ctaHref: '/products',
    secondaryCtaLabel: 'Enquire Now',
    secondaryCtaHref: '/contact',
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        company={mergedCompany}
        navigation={siteConfig.navigation}
        navCta={siteConfig.navCta}
        brochure={siteConfig.brochure}
        currentPath={pathname}
        onNavigate={handleNavigate}
      />

      {activePage !== 'admin' && <BrochureTab brochure={siteConfig.brochure} />}

      <main id="main-content" className="page-main">
        {activePage === 'admin' && (
          <AdminPage onNavigate={handleNavigate} onSiteUpdated={loadPublicSite} />
        )}

        {activePage === 'about' && (
          <AboutPage aboutPage={siteConfig.aboutPage} aboutSummary={mergedAbout} onNavigate={handleNavigate} />
        )}

        {activePage === 'products' && (
          <>
            <ProductsPage
              productCatalog={mergedProductCatalog}
              selectedCategoryId={selectedProductCategory}
              onSelectCategory={setSelectedProductCategory}
              onNavigate={handleNavigate}
              onEnquire={handleEnquire}
              onOpenVideo={setActiveVideo}
            />
            <BrandsPartsSection brandParts={mergedBrands} onEnquire={handleEnquire} onOpenVideo={setActiveVideo} />
            <OilsSection oils={mergedOils} onEnquire={handleEnquire} />
            <ManufacturingSection manufacturing={mergedManufacturing} onOpenVideo={setActiveVideo} />
          </>
        )}

        {activePage === 'spare-parts' && (
          <>
            <div className="subpage-bar">
              <div className="container subpage-bar__inner">
                <nav className="subpage-bar__breadcrumb" aria-label="Breadcrumb">
                  <a href="/" className="subpage-bar__back" onClick={(e) => handleNavigate(e, '/')}>
                    <ChevronLeftIcon />
                    <span>Back to Home</span>
                  </a>
                  <span className="subpage-bar__sep" aria-hidden="true">/</span>
                  <span className="subpage-bar__current" aria-current="page">Spare Parts Solutions</span>
                </nav>
              </div>
            </div>
            <SparePartsSection spares={mergedSpares} onEnquire={handleEnquire} />
            <BrandsPartsSection brandParts={mergedBrands} onEnquire={handleEnquire} onOpenVideo={setActiveVideo} />
            <OilsSection oils={mergedOils} onEnquire={handleEnquire} />
            <AccessoriesSection accessories={mergedAccessories} />
            <EnquiryCtaSection enquiryCta={siteConfig.enquiryCta} onNavigate={handleNavigate} />
          </>
        )}

        {activePage === 'contact' && (
          <ContactPage
            contact={mergedContact}
            preselectedProduct={enquiryDraft.product}
            preselectedNote={enquiryDraft.note}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'why-choose-us' && (
          <WhyChooseUsPage whyChooseUs={whyChooseUsPageData} onNavigate={handleNavigate} />
        )}

        {activePage === 'industries' && (
          <InfoPage pageData={siteConfig.infoPages.industries} onNavigate={handleNavigate} />
        )}

        {activePage === 'clientele' && (
          <ClientelePage clientele={siteConfig.infoPages.clientele} onNavigate={handleNavigate} onEnquire={handleEnquire} />
        )}

        {activePage === 'blogs' && (
          <BlogsPage blogs={mergedBlogs} onOpenArticle={setActiveArticle} onNavigate={handleNavigate} />
        )}

        {activePage === 'gallery' && (
          <GalleryPage
            galleryPage={siteConfig.galleryPage}
            productCategories={siteConfig.productRange.categories}
            machines={mergedMachineCatalog.items}
            spares={mergedSpares}
            oils={mergedOils.items}
            manufacturing={mergedManufacturing.items}
            accessories={mergedAccessories}
            videos={machineSections.videoShowcase?.videos}
            onOpenVideo={setActiveVideo}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'not-found' && (
          <section className="not-found-section" aria-labelledby="not-found-heading">
            <div className="container">
              <div className="ds-empty">
                <h1 id="not-found-heading" className="section-title">Page Not Found</h1>
                <p className="ds-empty__text">
                  The requested page is unavailable. Explore SERAC compressed air equipment or return to Home.
                </p>
                <div className="not-found-section__actions">
                  <Button href="/" variant="primary" showArrow onClick={(e) => handleNavigate(e, '/')}>
                    Back to Home
                  </Button>
                  <Button href="/products" variant="secondary" onClick={(e) => handleNavigate(e, '/products')}>
                    Explore Products
                  </Button>
                </div>
              </div>
            </div>
          </section>
        )}

        {activePage === 'home' && (
          <>
            <Hero heroConfig={mergedHero} activeIndex={activeSlideIndex} onSlideChange={setActiveSlideIndex} onNavigate={handleNavigate} />
            <StatsStrip stats={mergedStats} />
            <SystemMarquee marquee={machineSections.systemMarquee} />
            <AboutSection about={mergedAbout} onNavigate={handleNavigate} />
            <ProductRangeSection machineCatalog={mergedMachineCatalog} onNavigate={handleNavigate} onEnquire={handleEnquire} />
            <RequirementSelector selector={machineSections.requirementSelector} videos={machineSections.videoShowcase?.videos} onEnquire={handleEnquire} onOpenVideo={setActiveVideo} />
            <ProductSpotlight spotlight={machineSections.productSpotlight} onNavigate={handleNavigate} />
            <ProcessSteps processSteps={machineSections.processSteps} />
            <PlantAirGuideSection guide={machineSections.plantAirSystemGuide} onEnquire={handleEnquire} />
            <ComparisonTable comparison={machineSections.comparisonTable} />
            <SparePartsSection spares={mergedSpares} onEnquire={handleEnquire} />
            <BrandsPartsSection brandParts={mergedBrands} onEnquire={handleEnquire} onOpenVideo={setActiveVideo} />
            <OilsSection oils={mergedOils} onEnquire={handleEnquire} />
            <ManufacturingSection manufacturing={mergedManufacturing} onOpenVideo={setActiveVideo} />
            <AccessoriesSection accessories={mergedAccessories} />
            <VideoShowcaseSection videoShowcase={machineSections.videoShowcase} onOpenVideo={setActiveVideo} onNavigate={handleNavigate} />
            <IndustryGrid industries={mergedIndustries} />
            <WhyChooseUsSection whyChooseUs={mergedWhyChooseUs} />
            <FaqAccordion faq={mergedFaq} />
            <PurchaseValueSection purchaseValue={machineSections.purchaseValueSection} onNavigate={handleNavigate} />
            <BlogsPreviewSection blogs={mergedBlogs} onOpenArticle={setActiveArticle} onNavigate={handleNavigate} />
            <EnquiryCtaSection enquiryCta={siteConfig.enquiryCta} onNavigate={handleNavigate} />
          </>
        )}
      </main>

      <ContactFooter
        company={mergedCompany}
        contact={mergedContact}
        navigation={siteConfig.navigation}
        productCategories={siteConfig.productRange.categories}
        onNavigate={handleNavigate}
      />

      {activePage !== 'admin' && (
        <WhatsAppButton href={mergedContact.whatsappHref} label={mergedContact.whatsappLabel} />
      )}

      <ArticleReader article={activeArticle} onClose={() => setActiveArticle(null)} onEnquire={handleEnquire} />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} onEnquire={handleEnquire} />
    </div>
  );
}
