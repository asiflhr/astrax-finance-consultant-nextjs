import Link from "next/link";

export default function Section4() {
    return (
        <>
            {/*finance-consultant-home section 4*/}
            <section className="finance-consultant-home-section-4 py-120 position-relative bg-green-5">
                <div className="container">
                    <div className="text-center mb-80">
                        <span className="fs-7 fw-medium bg-primary px-2 py-1 text-dark text-capitalize">case sutdy</span>
                        <h1 className="my-3 text-white text-anime-style-2">
                            Company’s <span className="text-primary">cases</span>
                        </h1>
                    </div>
                    <div className="row">
                        <div className="col-12" data-aos="fade-up" data-aos-delay={0}>
                            <div className="card-portfolio d-flex flex-lg-row flex-column gap-4 align-items-lg-center border-bottom border-top border-opacity-10 border-white">
                                <Link href="/projects-details">
                                    <img className="img" src="assets/imgs/pages/finance-consultant/page-home/home-section-4/img-1.png" alt="AstraX" />
                                </Link>
                                <div className=" card-content ">
                                    <span className="fs-7 fw-medium text-primary">2022</span>
                                    <Link href="/projects-details">
                                        <h6 className="text-white">Google: Founders you want to invest</h6>
                                    </Link>
                                </div>
                                <div className="ms-auto">
                                    <Link href="/projects-details" className="btn btn-green-5 text-white">
                                        case details
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="white" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-12" data-aos="fade-up" data-aos-delay={200}>
                            <div className="card-portfolio d-flex flex-lg-row flex-column gap-4 align-items-lg-center border-bottom border-opacity-10 border-white">
                                <Link href="/projects-details">
                                    <img className="img" src="assets/imgs/pages/finance-consultant/page-home/home-section-4/img-1.png" alt="AstraX" />
                                </Link>
                                <div className=" card-content ">
                                    <span className="fs-7 fw-medium text-primary">2021</span>
                                    <Link href="/projects-details">
                                        <h6 className="text-white">Techi: Touching two worlds</h6>
                                    </Link>
                                </div>
                                <div className="ms-auto">
                                    <Link href="/projects-details" className="btn btn-green-5 text-white">
                                        case details
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="white" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-12" data-aos="fade-up" data-aos-delay={400}>
                            <div className="card-portfolio d-flex flex-lg-row flex-column gap-4 align-items-lg-center border-bottom border-opacity-10 border-white">
                                <Link href="/projects-details">
                                    <img className="img" src="assets/imgs/pages/finance-consultant/page-home/home-section-4/img-1.png" alt="AstraX" />
                                </Link>
                                <div className=" card-content ">
                                    <span className="fs-7 fw-medium text-primary">2020</span>
                                    <Link href="/projects-details">
                                        <h6 className="text-white">Apple: Contribute to business success?</h6>
                                    </Link>
                                </div>
                                <div className="ms-auto">
                                    <Link href="/projects-details" className="btn btn-green-5 text-white">
                                        case details
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="white" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-12" data-aos="fade-up" data-aos-delay={600}>
                            <div className="card-portfolio d-flex flex-lg-row flex-column gap-4 align-items-lg-center border-bottom border-opacity-10 border-white">
                                <Link href="/projects-details">
                                    <img className="img" src="assets/imgs/pages/finance-consultant/page-home/home-section-4/img-1.png" alt="AstraX" />
                                </Link>
                                <div className=" card-content ">
                                    <span className="fs-7 fw-medium text-primary">2025</span>
                                    <Link href="/projects-details">
                                        <h6 className="text-white">LG: Asset management tool</h6>
                                    </Link>
                                </div>
                                <div className="ms-auto">
                                    <Link href="/projects-details" className="btn btn-green-5 text-white">
                                        case details
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="white" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-12" data-aos="fade-up" data-aos-delay={800}>
                            <div className="card-portfolio d-flex flex-lg-row flex-column gap-4 align-items-lg-center border-bottom border-opacity-10 border-white">
                                <Link href="/projects-details">
                                    <img className="img" src="assets/imgs/pages/finance-consultant/page-home/home-section-4/img-1.png" alt="AstraX" />
                                </Link>
                                <div className=" card-content ">
                                    <span className="fs-7 fw-medium text-primary">2023</span>
                                    <Link href="/projects-details">
                                        <h6 className="text-white">Xtrax: Ready to you see yourself in a new way?</h6>
                                    </Link>
                                </div>
                                <div className="ms-auto">
                                    <Link href="/projects-details" className="btn btn-green-5 text-white">
                                        case details
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="white" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="text-center">
                            <Link href="/projects" className="btn btn-primary mt-8" data-aos="fade-up" data-aos-delay={1000}>
                                <span>more cases</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                    <g clipPath="url(#clip0_816_117)">
                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#001D21" />
                                    </g>
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
