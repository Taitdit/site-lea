import "./Contact.scss";

const Contact = () => {
    return (
        <section className="contact" id="contact">
            <div className="contact__container">
                <h2>Contact</h2>

                <div className="contact__content">
                    <p className="contact__intro">
                        Une envie, une idée, un projet ?
                    </p>

                    <p className="contact__text">
                        Vous souhaitez échanger autour d’une création, poser une
                        question ou simplement en savoir plus sur mon travail ?
                        Je serai ravie de vous répondre et de découvrir votre projet.
                    </p>

                    <p className="contact__name">Léa Lemoine</p>

                    <div className="contact__links">
                        <a
                            href="mailto:atelier@strates-atelier.com"
                            className="contact__link"
                            aria-label="Envoyer un e-mail à Strates atelier"
                        >
                            <span className="contact__label">
                                Par e-mail
                            </span>
                            <span className="contact__value">
                                atelier@strates-atelier.com
                            </span>
                        </a>
                        <a
                            href="mailto:lea.l@me.com"
                            className="contact__link"
                            aria-label="Envoyer un e-mail à Léa Lemoine"
                        >
                            <span className="contact__label">
                                Ou sur cette e-mail 
                            </span>
                            <span className="contact__value">
                               lea.l@me.com
                            </span>
                        </a>



                        <a
                            href="https://www.instagram.com/strates_atelier/"
                            className="contact__link"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Retrouvez STRATES Atelier sur Instagram (nouvel onglet)"
                        >
                            <span className="contact__label">
                               Ou sur Instagram
                            </span>

                            <span className="contact__value">
                                <svg
                                    className="contact__icon"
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

                                @strates_atelier
                            </span>
                        </a>

                        {/* <a
                            href="tel:+33642940094"
                            className="contact__link"
                            aria-label="Appeler Léa Lemoine au 06 42 94 00 94"
                        >
                            <span className="contact__label">Par téléphone</span>
                            <span className="contact__value">
                                06 42 94 00 94
                            </span>
                        </a> */}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;