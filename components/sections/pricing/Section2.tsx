import Link from "next/link";

export default function Section2() {
    return (
        <>
            {/*finance-consultant pricing section 3*/}
            <section className="finance-consultant-pricing-section-3 position-relative overflow-hidden pt-120 pb-120 bg-primary-2">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <span className="fs-7 fw-medium bg-primary px-2 py-1 text-dark text-capitalize">Solid solution for your business</span>
                            <h2 className="my-3 text-anime-style-2">Evolve, elevate, excel</h2>
                            <div className="accordion">
                                <div className="px-0 card collapse-custom mb-3 border-0" data-aos="fade-up-right" data-aos-delay={0}>
                                    <div className="p-0 card-header border-0 bg-white rounded-0">
                                        <Link className="collapsed p-3 fw-bold justify-content-between d-flex align-items-center" data-bs-toggle="collapse" href="#collapse1">
                                            <h6 className="mb-0 fs-7">
                                                <span>Education and empowerment are at the core?</span>
                                            </h6>
                                            <span className="me-3 arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse1" className="collapse" data-bs-parent=".accordion">
                                        <p className="pe-3 fs-6 fw-regular ps-3">In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.</p>
                                    </div>
                                </div>
                                <div className="px-0 card collapse-custom mb-3 border-0" data-aos="fade-up-right" data-aos-delay={200}>
                                    <div className="p-0 card-header border-0 bg-white rounded-0">
                                        <Link className="p-3 fw-bold justify-content-between d-flex align-items-center" data-bs-toggle="collapse" href="#collapse2">
                                            <h6 className="mb-0 fs-7">
                                                <span>We are proud to incorporate socially responsible?</span>
                                            </h6>
                                            <span className="me-3 arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse2" className="collapse show" data-bs-parent=".accordion">
                                        <p className="pe-3 fs-6 fw-regular ps-3">In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.</p>
                                    </div>
                                </div>
                                <div className="px-0 card collapse-custom mb-3 border-0" data-aos="fade-up-right" data-aos-delay={400}>
                                    <div className="p-0 card-header border-0 bg-white rounded-0">
                                        <Link className="collapsed p-3 fw-bold justify-content-between d-flex align-items-center" data-bs-toggle="collapse" href="#collapse3">
                                            <h6 className="mb-0 fs-7">
                                                <span>Your goals are at the center of everything?</span>
                                            </h6>
                                            <span className="me-3 arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse3" className="collapse" data-bs-parent=".accordion">
                                        <p className="pe-3 fs-6 fw-regular ps-3">In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.</p>
                                    </div>
                                </div>
                                <div className="px-0 card collapse-custom mb-3 border-0" data-aos="fade-up-right" data-aos-delay={600}>
                                    <div className="p-0 card-header border-0 bg-white rounded-0">
                                        <Link className="collapsed p-3 fw-bold justify-content-between d-flex align-items-center" data-bs-toggle="collapse" href="#collapse4">
                                            <h6 className="mb-0 fs-7">
                                                <span>Join countless individuals and businesses?</span>
                                            </h6>
                                            <span className="me-3 arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse4" className="collapse" data-bs-parent=".accordion">
                                        <p className="pe-3 fs-6 fw-regular ps-3">In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 text-end">
                            <img className="wow img-custom-anim-right" src="assets/imgs/pages/finance-consultant/page-pricing/img-1.png" alt="AstraX" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
