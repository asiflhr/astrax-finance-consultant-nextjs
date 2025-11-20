interface PageHeaderProps {
    title: string;
}

export default function PageHeader({ title }: PageHeaderProps) {
    return (
        <>
            {/*finance-consultant section-header-1*/}
            <section className="finance-consultant-section-header-1 position-relative">
                <div className="pt-250-keep pb-150 bg-green-5">
                    <div className="container position-relative z-1">
                        <div className="row align-items-center">
                            <div className="col-lg-5 col-md-12">
                                <span className="fs-7 fw-medium bg-primary px-2 py-1 text-dark text-capitalize">Solid solution for your business</span>
                                <h1 className="text-white my-3 text-anime-style-2">{title}</h1>
                            </div>
                            <div className="col-lg-6 offset-lg-1">
                                <p className="mb-0 text-white text-opacity-75 wow img-custom-anim-top">We consider all the drivers of change gives you the an blocks &amp; you need to change to create a truly professional website - so you can save time and stay focused to it.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="position-relative">
                    <div className="container position-relative z-1">
                        <div className="position-relative" data-aos="fade-up">
                            <div className="contact-map">
                                <iframe className="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25279991725!2d-74.1444877707482!3d40.697631233381586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2zVGjDoG5oIHBo4buRIE5ldyBZb3JrLCBUaeG7g3UgYmFuZyBOZXcgWW9yaywgSG9hIEvhu7M!5e0!3m2!1svi!2s!4v1729152035449!5m2!1svi!2s" width={600} height={450} style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                            </div>
                        </div>
                    </div>
                    <div className="position-absolute top-0 start-0 w-100 h-25 bg-green-5 z-0" />
                </div>
            </section>
        </>
    );
}
