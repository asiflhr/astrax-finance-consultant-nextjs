import Link from "next/link";

export default function Section3() {
    return (
        <>
            {/*finance-consultant-about section 4*/}
            <section className="finance-consultant-about-section-4 py-120 position-relative overflow-hidden">
                <div className="container">
                    <div className="text-center mb-80">
                        <span className="fs-7 fw-medium bg-primary px-2 py-1 text-dark text-capitalize">our avengers</span>
                        <h2 className="text-dark mt-4 mb-4 fs-36 text-anime-style-2">Meet with our team</h2>
                    </div>
                    <div className="row g-5">
                        <div className="col-lg-4 col-md-6 d-flex justify-content-center">
                            <div className="card-team-conference d-flex flex-column align-items-center zoom-img" data-aos="fade-up" data-aos-delay={0}>
                                <Link href="#" className="position-relative d-inline-flex overflow-hidden">
                                    <img src="assets/imgs/pages/finance-consultant/page-about/img-10.png" alt="AstraX" />
                                </Link>
                                <div>
                                    <p className="btn-text mt-5">speakers</p>
                                    <Link href="#">
                                        <h5 className="text-dark">Eliana M. Thompson</h5>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 d-flex justify-content-center">
                            <div className="card-team-conference d-flex flex-column align-items-center zoom-img" data-aos="fade-up" data-aos-delay={200}>
                                <Link href="#" className="position-relative d-inline-flex overflow-hidden">
                                    <img src="assets/imgs/pages/finance-consultant/page-about/img-11.png" alt="AstraX" />
                                </Link>
                                <div>
                                    <p className="btn-text mt-5">speakers</p>
                                    <Link href="#">
                                        <h5 className="text-dark">Penelope N. Harris</h5>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 d-flex justify-content-center">
                            <div className="card-team-conference d-flex flex-column align-items-center zoom-img" data-aos="fade-up" data-aos-delay={400}>
                                <Link href="#" className="position-relative d-inline-flex overflow-hidden">
                                    <img src="assets/imgs/pages/finance-consultant/page-about/img-12.png" alt="AstraX" />
                                </Link>
                                <div>
                                    <p className="btn-text mt-5">speakers</p>
                                    <Link href="#">
                                        <h5 className="text-dark">Gabriella S. Adams</h5>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
