import { useEffect, useState } from "react";
import "./Hero.scss";

const images = [
    "/img/01.webp",
    "/img/02.webp",
    "/img/03.webp",
    "/img/04.webp",
];

const Hero = () => {
    const [scrollY, setScrollY] = useState(0);
    const [currentImage, setCurrentImage] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const [prefersReducedMotion, setPrefersReducedMotion] = useState(
        () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    // Détection des préférences d'accessibilité
    useEffect(() => {
        const mediaQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const handleChange = (event) => {
            setPrefersReducedMotion(event.matches);
        };

        mediaQuery.addEventListener("change", handleChange);

        return () => {
            mediaQuery.removeEventListener("change", handleChange);
        };
    }, []);

    // Défilement automatique des images
    useEffect(() => {
        if (isPaused || prefersReducedMotion) return;

        const interval = setInterval(() => {
            setCurrentImage((previous) => (
                (previous + 1) % images.length
            ));
        }, 4000);

        return () => clearInterval(interval);
    }, [isPaused, prefersReducedMotion]);

    // Effet de déplacement du titre au scroll
    useEffect(() => {
        if (prefersReducedMotion) return;

        let ticking = false;
        let animationFrame;

        const handleScroll = () => {
            if (!ticking) {
                animationFrame = window.requestAnimationFrame(() => {
                    setScrollY(window.scrollY);
                    ticking = false;
                });

                ticking = true;
            }
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.cancelAnimationFrame(animationFrame);
        };
    }, [prefersReducedMotion]);

    const previousImage =
        (currentImage - 1 + images.length) % images.length;

    return (
        <section id="hero">
            <div className="hero">

                <div className="hero__slider" aria-hidden="true">
                    {images.map((image, index) => (
                        <img
                            key={image}
                            src={image}
                            alt=""
                            className={[
                                "hero__image",
                                index === currentImage
                                    ? "hero__image--active"
                                    : "",
                                index === previousImage
                                    ? "hero__image--previous"
                                    : "",
                            ].filter(Boolean).join(" ")}
                            fetchPriority={index === 0 ? "high" : "low"}
                            decoding="async"
                        />
                    ))}
                </div>

                <h1
                    className="hero__title"
                    style={{
                        transform: `translateY(${
                            prefersReducedMotion ? 0 : scrollY
                        }px)`
                    }}
                >
                    <b>strates</b>
                    Métallerie d'art et matière minérale
                </h1>

                {!prefersReducedMotion && (
                    <button
                        type="button"
                        className="hero__control"
                        onClick={() => setIsPaused((previous) => !previous)}
                        aria-label={
                            isPaused
                                ? "Reprendre le diaporama"
                                : "Mettre le diaporama en pause"
                        }
                    >
                        {isPaused ? (
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        ) : (
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <rect x="7" y="5" width="3" height="14" />
                                <rect x="14" y="5" width="3" height="14" />
                            </svg>
                        )}
                    </button>
                )}

            </div>
        </section>
    );
};

export default Hero;