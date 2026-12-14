import { Link as ScrollLink } from "react-scroll";
import { Link, useLocation } from "react-router-dom";
import Logo from "../svg/Logo";

import "./Footer.scss";

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const location = useLocation();

    const isHome = location.pathname === "/";

    const renderNavLink = (sectionId, label) => {
        if (isHome) {
            return (
                <ScrollLink
                    to={sectionId}
                    smooth
                    offset={-50}
                >
                    {label}
                </ScrollLink>
            );
        }

        return (
            <Link
                to="/"
                state={{ scrollTo: sectionId }}
                
                aria-current={
                    location.pathname === "/mentions-legales"
                        ? "page"
                        : undefined
                }
            >
                {label}
            </Link>
        );
    };

    return (
        <footer className="footer">
            <div className="footer__overlay" />

            <div className="footer__container">
                <div className="footer__top">

                {isHome ? (
                    <ScrollLink
                        to="hero"
                        smooth
                        offset={-100}
                        className="footer__logo"
                        aria-label="Retour à l'accueil"
                    >
                        <Logo />
                    </ScrollLink>
                ) : (
                    <Link
                        to="/"
                        className="footer__logo"
                        aria-label="Retour à l'accueil"
                    >
                        <Logo />
                    </Link>
                )}

                <nav
                    className="footer__nav"
                    aria-label="Navigation secondaire"
                >
                    {renderNavLink("realisations", "Réalisations")}
                    {renderNavLink("a-propos", "À propos")}
                    {renderNavLink("contact", "Contact")}

                    <a
                        href="https://www.instagram.com/strates_atelier/"
                        className="footer__social"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Retrouvez STRATES Atelier sur Instagram (nouvel onglet)"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            focusable="false"
                        >
                            <rect
                                x="2"
                                y="2"
                                width="20"
                                height="20"
                                rx="5"
                            />
                            <circle cx="12" cy="12" r="4" />
                            <circle
                                cx="18"
                                cy="6"
                                r="1"
                                fill="currentColor"
                                stroke="none"
                            />
                        </svg>
                    </a>
                </nav>
                </div>

                <div className="footer__bottom">
                    <p>
                        © {currentYear} Strates — Tous droits réservés
                    </p>

                    <Link
                        to="/mentions-legales"
                        className={
                            location.pathname === "/mentions-legales"
                                ? "active"
                                : ""
                        }
                        aria-current={
                            location.pathname === "/mentions-legales"
                                ? "page"
                                : undefined
                        }
                    >
                        Mentions légales
                    </Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;