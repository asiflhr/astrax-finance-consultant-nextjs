import Link from "next/link";

export default function Section2() {
    return (
        <>
            {/*finance-consultant about section 3*/}
            <section className="finance-consultant-about-section-3 position-relative overflow-hidden pb-120 pt-120 bg-primary-2">
                <div className="container position-relative z-1">
                    <div className="row align-items-center">
                        <div className="col-lg-6 order-3 order-lg-1 mt-lg-0 mt-8">
                            <div className="position-relative d-inline-block">
                                <img className="wow img-custom-anim-left" src="assets/imgs/pages/finance-consultant/page-about/img-1.png" alt="AstraX" />
                                <div className="position-absolute top-50 start-100 translate-middle border border-primary bg-white shadow-1 icon-shape icon-160 rounded-circle">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={41} height={40} viewBox="0 0 41 40" fill="none">
                                        <path
                                            d="M20.7919 26.7016C20.6523 26.4921 20.5127 26.3874 20.373 26.3874C20.2334 26.3874 20.0938 26.4921 19.9542 26.7016L12.2055 39.5812C11.9961 39.7906 11.6819 39.9302 11.2631 40C10.914 40 10.5301 39.8953 10.1113 39.6859L5.08508 36.1257C4.387 35.637 4.31719 35.0436 4.87565 34.3456L14.0903 23.0367C14.2997 22.8272 14.3695 22.6178 14.2997 22.4084C14.2299 22.199 14.0205 22.0593 13.6715 21.9895L0.791885 18.4293C0.0239966 18.2199 -0.185428 17.5916 0.163612 16.5445L2.15314 11.2042C2.50218 10.3665 3.02574 10.1571 3.72382 10.5759L15.8704 15.7068C16.2195 15.8464 16.4638 15.8813 16.6034 15.8115C16.8128 15.6719 16.9175 15.4276 16.9175 15.0785L15.8704 1.15184C15.8006 0.872604 15.8704 0.628275 16.0798 0.418849C16.2893 0.139616 16.6034 0 17.0222 0H23.7238C24.1427 0 24.4219 0.139616 24.5615 0.418849C24.7709 0.628275 24.8756 0.872604 24.8756 1.15184L23.8285 15.1832C23.7587 15.8115 24.0031 16.0209 24.5615 15.8115L37.127 10.3665C37.9647 9.94764 38.5231 10.2269 38.8024 11.2042L40.4777 16.4398C40.757 17.4171 40.4777 18.0105 39.64 18.2199L27.0746 21.9895C26.7954 22.0593 26.6209 22.2339 26.551 22.5131C26.551 22.7225 26.6558 22.9319 26.8652 23.1414L35.661 33.822C35.9402 34.171 36.0449 34.555 35.9751 34.9738C35.9053 35.3229 35.5912 35.7068 35.0327 36.1257L30.6348 39.1623C30.1462 39.5113 29.6924 39.651 29.2736 39.5812C28.8547 39.5113 28.5406 39.3717 28.3312 39.1623L20.7919 26.7016Z"
                                            fill="#ECAB23"
                                        />
                                    </svg>
                                    <div className="position-absolute top-50 start-50 translate-middle w-100">
                                        <h6 className="circle-text rotateme">our digital business approach - 2000 -</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 order-2 px-lg-5">
                            <span className="fs-7 fw-medium bg-primary px-2 py-1 text-dark text-capitalize">ROI Growth</span>
                            <h2 className="text-dark mt-4 mb-4 fs-36 text-anime-style-3">We are leading in the market last 40 years.</h2>
                            <p className="pb-4 text-anime-style-1">This year’s theme centers on the evolving role of design in crafting meaningful, sustainable, and inclusive experiences. Together, we’ll explore how design intersects with technology, ethics, and culture to influence the way we live, work.</p>
                            <div className="pe-10 rounded-4">
                                <div className="position-relative py-5 overflow-hidden">
                                    <div className="progress position-relative overflow-visible" role="progressbar" aria-label="Basic example" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100}>
                                        <div className="progress-bar rounded-pill wow img-custom-anim-left" style={{ width: "100%" }} />
                                    </div>
                                    <span className="position-absolute top-0 start-0 mb-2 fs-7 fw-medium">Work experience</span>
                                    <span className="text-opacity-50 position-absolute top-0 end-0 mt-2 fs-7 fw-medium">100%</span>
                                </div>
                                <div className="position-relative py-5 overflow-hidden">
                                    <div className="progress position-relative overflow-visible" role="progressbar" aria-label="Basic example" aria-valuenow={74} aria-valuemin={0} aria-valuemax={74}>
                                        <div className="progress-bar rounded-pill wow img-custom-anim-left" style={{ width: "74%" }} />
                                    </div>
                                    <span className="position-absolute top-0 start-0 mb-2 fs-7 fw-medium">Core solutions</span>
                                    <span className="text-opacity-50 position-absolute top-0 end-0 mt-2 fs-7 fw-medium">74%</span>
                                </div>
                            </div>
                            <Link href="/services-details" className="btn btn-primary mt-5" data-aos="fade-up">
                                read more
                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                    <g clipPath="url(#clip0_1329_2245)">
                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#292929" />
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
