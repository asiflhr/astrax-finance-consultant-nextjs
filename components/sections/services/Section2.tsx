import Link from "next/link";

export default function Section2() {
    return (
        <>
            {/*finance-consultant services section 3*/}
            <section className="finance-consultant-services-section-3 position-relative overflow-hidden pb-120 pt-120 bg-primary-2">
                <div className="container">
                    <div className="text-center mb-80">
                        <span className="fs-7 fw-medium bg-primary px-2 py-1 text-dark text-capitalize">Solid solution for your business</span>
                        <h1 className="my-3 text-anime-style-2">Evolve, elevate, excel</h1>
                    </div>
                    <div className="row g-4">
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={0}>
                            <div className="card-services hover-up">
                                <Link href="/services-details">
                                    <img className="w-100" src="assets/imgs/pages/finance-consultant/page-services/img-2.png" alt="AstraX" />
                                </Link>
                                <div className="card-body bg-white p-5">
                                    <Link href="/services-details">
                                        <h6 className="fs-20">Finance solutions</h6>
                                    </Link>
                                    <p>We offer wide range of digital marketing services anyway.</p>
                                    <Link href="/services-details" className="fw-medium fs-7">
                                        Read More
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={200}>
                            <div className="card-services hover-up">
                                <Link href="/services-details">
                                    <img className="w-100" src="assets/imgs/pages/finance-consultant/page-services/img-3.png" alt="AstraX" />
                                </Link>
                                <div className="card-body bg-white p-5">
                                    <Link href="/services-details">
                                        <h6 className="fs-20">Finance solutions</h6>
                                    </Link>
                                    <p>We offer wide range of digital marketing services anyway.</p>
                                    <Link href="/services-details" className="fw-medium fs-7">
                                        Read More
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={400}>
                            <div className="card-services hover-up">
                                <Link href="/services-details">
                                    <img className="w-100" src="assets/imgs/pages/finance-consultant/page-services/img-4.png" alt="AstraX" />
                                </Link>
                                <div className="card-body bg-white p-5">
                                    <Link href="/services-details">
                                        <h6 className="fs-20">Finance solutions</h6>
                                    </Link>
                                    <p>We offer wide range of digital marketing services anyway.</p>
                                    <Link href="/services-details" className="fw-medium fs-7">
                                        Read More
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
