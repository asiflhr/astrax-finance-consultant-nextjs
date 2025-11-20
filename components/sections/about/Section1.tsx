import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*finance-consultant about section 2*/}
            <section className="finance-consultant-about-section-2 position-relative overflow-hidden pt-120 pb-120">
                <div>
                    <div className="container position-relative z-1">
                        <div className="row g-4 align-items-center">
                            <div className="col-lg-5 col-md-12">
                                <span className="fs-7 fw-medium bg-primary px-2 py-1 text-dark text-capitalize">since from 1990</span>
                                <h2 className="my-3 text-anime-style-3">Solutions today for tomorrow’s success</h2>
                                <p className="wow img-custom-anim-top">We offer a wide range of digital marketing services that cater to business of all sizes. A forward-thinking and clever approach. Our team will develop a practical strategy as well as manage and coordinate your project campaign.</p>
                                <Link href="/contact" className="btn btn-primary mt-5" data-aos="fade-up">
                                    get in touch
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                        <g clipPath="url(#clip0_1020_1202)">
                                            <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#001D21" />
                                        </g>
                                    </svg>
                                </Link>
                            </div>
                            <div className="col-lg-6 offset-lg-1">
                                <div className="border-top py-5" data-aos="fade-right" data-aos-delay={400}>
                                    <div className="d-flex justify-content-between">
                                        <h6>Expert Meeting</h6>
                                        <h6 className="opacity-50">01</h6>
                                    </div>
                                    <p className="mb-0">We offer a wide range of digital marketing services that cater to business of all sizes. A forward-thinking and clever approach.</p>
                                </div>
                                <div className="border-top py-5" data-aos="fade-right" data-aos-delay={600}>
                                    <div className="d-flex justify-content-between">
                                        <h6>Detailed Weekly Report</h6>
                                        <h6 className="opacity-50">02</h6>
                                    </div>
                                    <p className="mb-0">We offer a wide range of digital marketing services that cater to business of all sizes. A forward-thinking and clever approach.</p>
                                </div>
                                <div className="border-top border-bottom py-5" data-aos="fade-right" data-aos-delay={800}>
                                    <div className="d-flex justify-content-between">
                                        <h6>Filtering projects for mass tax</h6>
                                        <h6 className="opacity-50">03</h6>
                                    </div>
                                    <p className="mb-0">We offer a wide range of digital marketing services that cater to business of all sizes. A forward-thinking and clever approach.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
