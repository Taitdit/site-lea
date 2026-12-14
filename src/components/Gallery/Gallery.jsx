import { useCallback, useEffect, useRef, useState } from "react";
import galleryImages from "../../data/galleryImages";
import "./Gallery.scss";

const INITIAL_VISIBLE_IMAGES = 10;

const MIN_ZOOM = 1;
const MAX_ZOOM = 2;

const Gallery = () => {
    const [showAll, setShowAll] = useState(false);
    const [activeIndex, setActiveIndex] = useState(null);
    const [zoom, setZoom] = useState(MIN_ZOOM);

    const closeButtonRef = useRef(null);
    const lastFocusedElement = useRef(null);
    const galleryRef = useRef(null);
    const lightboxRef = useRef(null);
    const zoomRef = useRef(null);

    const isLightboxOpen = activeIndex !== null;
    const activeImage = galleryImages[activeIndex];

    const visibleImages = showAll
        ? galleryImages
        : galleryImages.slice(0, INITIAL_VISIBLE_IMAGES);

    // OUVERTURE ET FERMETURE DE LA LIGHTBOX

    const openLightbox = (index, trigger) => {
        lastFocusedElement.current = trigger;
        setZoom(MIN_ZOOM);
        setActiveIndex(index);
    };

    const closeLightbox = useCallback(() => {
        setActiveIndex(null);
        setZoom(MIN_ZOOM);

        setTimeout(() => {
            lastFocusedElement.current?.focus();
        }, 0);
    }, []);

    // NAVIGATION ENTRE LES IMAGES

    const showPrevious = useCallback(() => {
        setZoom(MIN_ZOOM);

        setActiveIndex((current) =>
            current === 0
                ? galleryImages.length - 1
                : current - 1
        );
    }, []);

    const showNext = useCallback(() => {
        setZoom(MIN_ZOOM);

        setActiveIndex((current) =>
            current === galleryImages.length - 1
                ? 0
                : current + 1
        );
    }, []);

    // FERMETURE AU CLIC SUR LE FOND

    const handleBackdropClick = (event) => {
        if (event.target === event.currentTarget) {
            closeLightbox();
        }
    };

    // GESTION DU ZOOM

    const zoomIn = () => {
        setZoom(MAX_ZOOM);
    };

    const zoomOut = () => {
        setZoom(MIN_ZOOM);
    };

    const toggleZoom = () => {
        setZoom((current) =>
            current === MIN_ZOOM
                ? MAX_ZOOM
                : MIN_ZOOM
        );
    };

    // CENTRAGE DE L'IMAGE LORS DU ZOOM

    useEffect(() => {
        const container = zoomRef.current;

        if (!container) return;

        container.scrollLeft =
            (container.scrollWidth - container.clientWidth) / 2;

        container.scrollTop =
            (container.scrollHeight - container.clientHeight) / 2;
    }, [zoom, activeIndex]);

    // AFFICHER PLUS / AFFICHER MOINS

    const toggleGallery = () => {
        if (showAll) {
            setShowAll(false);

            setTimeout(() => {
                galleryRef.current?.scrollIntoView({
                    behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches
                        ? "auto"
                        : "smooth",
                    block: "start",
                });
            }, 0);

            return;
        }

        setShowAll(true);
    };

    // GESTION DU FOCUS ET DU SCROLL DU BODY

    useEffect(() => {
        if (!isLightboxOpen) return;

        closeButtonRef.current?.focus();

        document.body.classList.add("lightbox-open");

        const handleFocusIn = (event) => {
            if (
                lightboxRef.current &&
                !lightboxRef.current.contains(event.target)
            ) {
                closeButtonRef.current?.focus();
            }
        };

        document.addEventListener("focusin", handleFocusIn);

        return () => {
            document.body.classList.remove("lightbox-open");

            document.removeEventListener(
                "focusin",
                handleFocusIn
            );
        };
    }, [isLightboxOpen]);

    // NAVIGATION AU CLAVIER

    useEffect(() => {
        if (!isLightboxOpen) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                closeLightbox();
                return;
            }

            // Autoriser le déplacement dans l'image zoomée
            // lorsque la zone de visualisation possède le focus.

            const isExploringImage =
                zoom > MIN_ZOOM &&
                zoomRef.current?.contains(document.activeElement);

            if (
                event.key === "ArrowLeft" &&
                !isExploringImage
            ) {
                event.preventDefault();
                showPrevious();
                return;
            }

            if (
                event.key === "ArrowRight" &&
                !isExploringImage
            ) {
                event.preventDefault();
                showNext();
                return;
            }

            // Maintenir le focus dans la lightbox

            if (event.key === "Tab") {
                const focusableElements =
                    lightboxRef.current?.querySelectorAll(
                        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                    );

                if (!focusableElements?.length) return;

                const firstElement = focusableElements[0];

                const lastElement =
                    focusableElements[focusableElements.length - 1];

                if (
                    event.shiftKey &&
                    document.activeElement === firstElement
                ) {
                    event.preventDefault();
                    lastElement.focus();
                }

                if (
                    !event.shiftKey &&
                    document.activeElement === lastElement
                ) {
                    event.preventDefault();
                    firstElement.focus();
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };
    }, [
        isLightboxOpen,
        zoom,
        closeLightbox,
        showPrevious,
        showNext,
    ]);

    return (
        <section
            ref={galleryRef}
            className="gallery"
            id="realisations"
            aria-labelledby="gallery-title"
        >
            <div className="gallery__container">

                <h2 id="gallery-title">
                    Réalisations
                </h2>

                {/* GALERIE */}

                <div
                    className="gallery__grid"
                    id="gallery-list"
                >
                    {visibleImages.map((image, index) => (
                        <button
                            className={`
                                gallery__item
                                gallery__item--${image.format}
                            `}
                            type="button"
                            key={image.src}
                            onClick={(event) =>
                                openLightbox(
                                    index,
                                    event.currentTarget
                                )
                            }
                            aria-label={`Agrandir : ${
                                image.name || image.alt
                            }`}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                decoding="async"
                                width="700"
                                height={
                                    image.format === "vertical"
                                        ? "1050"
                                        : "700"
                                }
                            />

                            <span
                                className="gallery__overlay"
                                aria-hidden="true"
                            >
                                {image.name && (
                                    <span className="gallery__name">
                                        {image.name}
                                    </span>
                                )}

                                {image.description && (
                                    <span className="gallery__description">
                                        {image.description}
                                    </span>
                                )}

                                <span className="gallery__zoom">
                                    +
                                </span>
                            </span>
                        </button>
                    ))}
                </div>

                {/* AFFICHER PLUS / MOINS */}

                <button
                    className="gallery__more"
                    type="button"
                    onClick={toggleGallery}
                    aria-expanded={showAll}
                    aria-controls="gallery-list"
                >
                    <span>
                        {showAll
                            ? "Afficher moins"
                            : "Afficher plus"}
                    </span>
                </button>

            </div>

            {/* LIGHTBOX */}

            {isLightboxOpen && (
                <div
                    ref={lightboxRef}
                    className="lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Galerie des réalisations"
                    onClick={handleBackdropClick}
                >

                    {/* FERMETURE */}

                    <button
                        ref={closeButtonRef}
                        className="lightbox__close"
                        type="button"
                        onClick={closeLightbox}
                        aria-label="Fermer la galerie"
                    >
                        ×
                    </button>

                    {/* IMAGE PRÉCÉDENTE */}

                    <button
                        className="
                            lightbox__navigation
                            lightbox__navigation--previous
                        "
                        type="button"
                        onClick={showPrevious}
                        aria-label="Image précédente"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                            focusable="false"
                        >
                            <path d="M14.5 6L8.5 12L14.5 18" />
                        </svg>
                    </button>

                    <div className="lightbox__content">

                        {/* IMAGE ET ZONE DE ZOOM */}

                       {/* IMAGE ET ZONE DE ZOOM */}

                        <div
                            ref={zoomRef}
                            className={`
                                lightbox__viewport
                                ${zoom === MAX_ZOOM
                                    ? "lightbox__viewport--zoomed"
                                    : ""}
                            `}
                            role="region"
                            aria-label="Zone de visualisation de l'image"
                            tabIndex={zoom > MIN_ZOOM ? 0 : -1}
                        >
                            <button
                                type="button"
                                className="lightbox__image-wrapper"
                                onClick={toggleZoom}
                                aria-label={
                                    zoom === MIN_ZOOM
                                        ? "Agrandir l'image à 200 %"
                                        : "Réduire l'image à 100 %"
                                }
                                style={{
                                    width: `${zoom * 100}%`,
                                    height: `${zoom * 100}%`,
                                }}
                            >
                                <img
                                    src={activeImage.src}
                                    alt={activeImage.alt}
                                    width="700"
                                    height={
                                        activeImage.format === "vertical"
                                            ? "1050"
                                            : "700"
                                    }
                                    draggable={false}
                                />
                            </button>
                        </div>

                        {/* CONTRÔLES DU ZOOM */}

                        <div className="lightbox__zoom-controls">

                            <button
                                className="lightbox__zoom-button"
                                type="button"
                                onClick={zoomOut}
                                aria-disabled={zoom === MIN_ZOOM}
                                aria-label="Réduire le zoom"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    aria-hidden="true"
                                    focusable="false"
                                >
                                    <circle cx="10" cy="10" r="7" />
                                    <path d="M15 15L21 21" />
                                    <path d="M7 10H13" />
                                </svg>
                            </button>

                            <span
                                className="lightbox__zoom-value"
                                role="status"
                                aria-atomic="true"
                            >
                                {Math.round(zoom * 100)} %
                            </span>

                            <button
                                className="lightbox__zoom-button"
                                type="button"
                                onClick={zoomIn}
                                aria-disabled={zoom === MAX_ZOOM}
                                aria-label="Agrandir l'image"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    aria-hidden="true"
                                    focusable="false"
                                >
                                    <circle cx="10" cy="10" r="7" />
                                    <path d="M15 15L21 21" />
                                    <path d="M7 10H13" />
                                    <path d="M10 7V13" />
                                </svg>
                            </button>

                        </div>

                        {/* PRÉSENTATION DE L'ŒUVRE */}

                        {(
                            activeImage.name ||
                            activeImage.description ||
                            activeImage.auteur ||
                            activeImage.photographe
                        ) && (
                            <div className="lightbox__credits">

                                {/* NOM */}

                                {activeImage.name && (
                                    <h3 className="lightbox__name">
                                        {activeImage.name}
                                    </h3>
                                )}

                                {/* DESCRIPTION */}

                                {activeImage.description && (
                                    <p className="lightbox__description" tabIndex={0}>
                                        {activeImage.description}
                                    </p>
                                )}

                                {/* AUTEUR ET PHOTOGRAPHE */}

                                {(
                                    activeImage.auteur ||
                                    activeImage.photographe
                                ) && (
                                    <div className="lightbox__attribution">

                                        {activeImage.auteur && (
                                            <p>
                                                <strong>Auteur</strong>

                                                <span>
                                                    {activeImage.auteur}
                                                </span>
                                            </p>
                                        )}

                                        {activeImage.photographe && (
                                            <p>
                                                <strong>Photographe</strong>

                                                <span>
                                                    {activeImage.photographe}
                                                </span>
                                            </p>
                                        )}

                                    </div>
                                )}

                            </div>
                        )}

                        {/* COMPTEUR */}

                        <p
                            className="lightbox__counter"
                            aria-live="polite"
                            aria-atomic="true"
                        >
                            {activeIndex + 1} / {galleryImages.length}
                        </p>

                    </div>

                    {/* IMAGE SUIVANTE */}

                    <button
                    className="
                        lightbox__navigation
                        lightbox__navigation--next
                    "
                    type="button"
                    onClick={showNext}
                    aria-label="Image suivante"
                >
                    <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <path d="M9.5 6L15.5 12L9.5 18" />
                    </svg>
                </button>

                </div>
            )}
        </section>
    );
};

export default Gallery;