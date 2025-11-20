import Link from "next/link";

export default function Footer() {
    return (
        <>
            {/* Footer */}
            <footer>
                <div className="section-footer-13 position-relative">
                    <div className="position-absolute end-50 top-0 logo-bg">
                        <svg xmlns="http://www.w3.org/2000/svg" width={770} height={556} viewBox="0 0 770 556" fill="none">
                            <path d="M73.337 377.899V-61.463L384.967 -239.531L696.674 -61.463V293.43L384.967 471.531L220 377.25V23.644L384.967 -70.626L550 23.644V208.312L384.967 302.593L366.674 292.143V108.773L458.876 56.0609L384.967 13.843L293.337 66.236V334.68L384.967 387.062L623.337 250.849V-18.893L384.967 -155.062L146.674 -18.893V419.787L384.967 556L770 336V-104L384.967 -324L0 -104V336L73.337 377.899Z" fill="white" />
                        </svg>
                    </div>
                    <div className="container-fluid">
                        <div className="container position-relative z-2">
                            <div className="row pb-120 pt-120">
                                <div className="position-relative text-center">
                                    <Link href="/" className="d-flex align-items-center gap-2 d-inline-flex">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={40} height={40} viewBox="0 0 40 40" fill="none">
                                            <g>
                                                <path className="fill-primary" d="M24.5043 9.79724L22.7082 18.3981L35.2929 17.1948L37.1117 7.00605L24.5043 9.79724Z" />
                                                <path className="fill-primary" d="M31.9171 17.6837L23.2697 20.6189L30.6333 30.3865L40.723 26.6545L31.9171 17.6837Z" />
                                                <path className="fill-primary" d="M28.4204 27.86L21.4605 22.2312L16.332 33.3249L24.7296 39.7347L28.4204 27.86Z" />
                                                <path className="fill-primary" d="M17.5913 29.998L19.1912 21.3633L6.63465 22.8288L5.04812 33.0511L17.5913 29.998Z" />
                                                <path className="fill-primary" d="M10.2917 22.1777L18.8717 19.0632L11.2859 9.45346L1.28177 13.3945L10.2917 22.1777Z" />
                                                <path className="fill-primary" d="M13.7243 12.2243L20.8121 17.7054L25.6875 6.50938L17.1442 0.277556L13.7243 12.2243Z" />
                                            </g>
                                        </svg>
                                        <h5 className="mb-0 text-white">Astrax</h5>
                                    </Link>
                                    <p className="fw-regular mt-5 mb-6 text-center px-md-10 px-0 opacity-75 text-white">
                                        Ready to grow your business? Start with Astrax &amp; become <br />
                                        faster every second.
                                    </p>
                                    <div className="d-flex align-items-center justify-content-center flex-wrap gap-4 mt-4">
                                        <Link href="/contact" className="btn btn-primary">
                                            <span>get started</span>
                                            <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                <g clipPath="url(#clip0_1032_914)">
                                                    <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#001D21" />
                                                </g>
                                            </svg>
                                        </Link>
                                        <Link href="#">
                                            <span className="text-white fw-bold fs-7 text-uppercase">info@astrax.com</span>
                                        </Link>
                                    </div>
                                    <div className="line-border position-absolute top-0 start-0" />
                                    <div className="line-border position-absolute top-0 end-0" />
                                </div>
                            </div>
                            <div className="row g-4 align-items-center py-4 border-top border-bottom border-opacity-10 border-white">
                                <div className="col-lg-4 mt-0 px-0">
                                    <div className="d-flex align-items-center justify-content-center justify-content-lg-start flex-wrap gap-md-5 gap-5 mb-3">
                                        <Link href="#">
                                            <span className="btn-text text-white text-capitalize">About</span>
                                        </Link>
                                        <Link href="#">
                                            <span className="btn-text text-white text-capitalize">Works</span>
                                        </Link>
                                        <Link href="#">
                                            <span className="btn-text text-white text-capitalize">How It Works</span>
                                        </Link>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-center justify-content-lg-start flex-wrap gap-md-5 gap-5">
                                        <Link href="#">
                                            <span className="btn-text text-white text-capitalize">Services</span>
                                        </Link>
                                        <Link href="#">
                                            <span className="btn-text text-white text-capitalize">Career</span>
                                        </Link>
                                        <Link href="#">
                                            <span className="btn-text text-white text-capitalize">Contact</span>
                                        </Link>
                                    </div>
                                </div>
                                <div className="col-lg-5 px-0 col-md-10 mx-md-auto mx-lg-0 ms-lg-auto">
                                    <form className="input-group position-relative">
                                        <input type="text" className="form-control email rounded-start-0 border-0" name="name" placeholder="Business email" />
                                        <button className="btn btn-primary h-100" type="submit" aria-label="subscribe">
                                            subscribe
                                        </button>
                                    </form>
                                </div>
                            </div>
                            <div className="text-center py-4 d-flex align-items-center justify-content-center flex-wrap">
                                <p className="text-white opacity-50 mb-0">Copyright &amp; design by</p>
                                <Link href="#" className="text-white">
                                    <span className="text-white opacity-100 fw-medium">&nbsp; ©Alithemes &nbsp;</span>
                                </Link>
                                <p className="text-white opacity-50 mb-0">2025, All Rights Reserved</p>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
