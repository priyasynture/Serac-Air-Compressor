'use client';
import './ContactFooter.css';

/**
 * Home Page Section 8 & Global Footer:
 * Logo, short about summary, quick links, product links, and contact details.
 */
export function ContactFooter({
  company,
  contact,
  navigation,
  productCategories,
  onNavigate,
}) {
  if (!contact) return null;

  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="contact-footer" aria-label="Footer">
      <div className="container">
        <div className="contact-footer__top">
          <div className="contact-footer__brand">
            <a
              href={company.logo.href}
              className="contact-footer__logo-link"
              aria-label={`${company.name} home`}
              onClick={(event) => onNavigate(event, company.logo.href)}
            >
              <img
                src={company.logo.darkSrc || company.logo.src}
                alt={company.logo.alt}
                width={company.logo.width}
                height={company.logo.height}
                loading="lazy"
                decoding="async"
                className="contact-footer__logo"
              />
            </a>
            <p className="contact-footer__tagline">{company.shortTagline}</p>
            <p className="contact-footer__about">{company.footerAbout}</p>
          </div>

          <div className="contact-footer__col">
            <h2 className="contact-footer__col-title">Quick Links</h2>
            <ul className="contact-footer__links">
              {navigation.slice(0, 5).map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="contact-footer__link"
                    onClick={(event) => onNavigate(event, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/contact"
                  className="contact-footer__link"
                  onClick={(event) => onNavigate(event, '/contact')}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="contact-footer__col">
            <h2 className="contact-footer__col-title">Products</h2>
            <ul className="contact-footer__links">
              {productCategories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={cat.ctaHref}
                    className="contact-footer__link"
                    onClick={(event) => onNavigate(event, cat.ctaHref)}
                  >
                    {cat.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/spare-parts"
                  className="contact-footer__link"
                  onClick={(event) => onNavigate(event, '/spare-parts')}
                >
                  Spare Parts Solutions
                </a>
              </li>
              <li>
                <a
                  href="/products/accessories"
                  className="contact-footer__link"
                  onClick={(event) => onNavigate(event, '/products/accessories')}
                >
                  Accessories
                </a>
              </li>
            </ul>
          </div>

          <div className="contact-footer__col">
            <h2 className="contact-footer__col-title">Contact Details</h2>
            <ul className="contact-footer__contact-list">
              <li>
                <span className="contact-footer__label">Address:</span>
                <p className="contact-footer__address">{contact.address}</p>
              </li>
              <li>
                <span className="contact-footer__label">Phone:</span>{' '}
                <span>
                  {contact.phones.map((phone, index) => (
                    <span key={phone.display}>
                      {index > 0 && ' / '}
                      <a href={phone.href} className="contact-footer__link">
                        {phone.display}
                      </a>
                    </span>
                  ))}
                </span>
              </li>
              <li>
                <span className="contact-footer__label">Email:</span>{' '}
                <a href={`mailto:${contact.email}`} className="contact-footer__link">
                  {contact.email}
                </a>
              </li>
              <li>
                <span className="contact-footer__label">Website:</span>{' '}
                <a
                  href={`https://${contact.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-footer__link"
                >
                  {contact.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="contact-footer__bottom">
          <p className="contact-footer__copy" suppressHydrationWarning>
            &copy; {currentYear} {company.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
