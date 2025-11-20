import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*finance-consultant services section 2*/}
            <section className="finance-consultant-services-section-2 position-relative overflow-hidden pt-120 pb-120 ">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-5">
                            <div className="position-relative wow img-custom-anim-left">
                                <div className="zoom-img">
                                    <img src="assets/imgs/pages/finance-consultant/page-services/img-1.png" alt="AstraX" />
                                </div>
                                <div className="position-absolute bottom-0 start-0 m-4 bg-white p-4" data-aos="fade-up" data-aos-delay={600}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width={60} height={60} viewBox="0 0 60 60" fill="none">
                                        <g clipPath="url(#clip0_1419_4614)">
                                            <path d="M58.2414 56.4839H56.3664V21.7969C56.3664 20.8261 55.5794 20.0391 54.6086 20.0391H47.5775C46.6067 20.0391 45.8197 20.8261 45.8197 21.7969V56.4839H42.3041V33.5154C42.3041 32.5447 41.5171 31.7577 40.5463 31.7577H33.5152C32.5444 31.7577 31.7574 32.5447 31.7574 33.5154V56.4839H28.2418V39.9607C28.2418 38.9899 27.4548 38.2029 26.484 38.2029H19.4529C18.4821 38.2029 17.6951 38.9899 17.6951 39.9607V56.4839H14.1795V44.1794C14.1795 43.2086 13.3925 42.4216 12.4217 42.4216H5.39055C4.41978 42.4216 3.63276 43.2086 3.63276 44.1794V56.4839H1.75779C0.78702 56.4839 0 57.2709 0 58.2417C0 59.2124 0.78702 59.9995 1.75779 59.9995H58.2414C59.2122 59.9995 59.9992 59.2124 59.9992 58.2417C59.9992 57.2709 59.2122 56.4839 58.2414 56.4839Z" fill="#001D21" />
                                            <path d="M1.75779 37.7698C12.7285 37.7698 24.6254 33.8298 35.2573 26.6755C43.5839 21.0723 50.5249 13.9142 54.8364 6.58457L56.5436 12.9556C56.7541 13.741 57.7702 14.4195 58.6964 14.1985C59.6407 13.9733 60.1905 12.9834 59.9393 12.0457L57.0609 1.30324C56.8095 0.365633 55.8461 -0.191 54.908 0.0603637L44.1656 2.9388C43.2279 3.19005 42.6715 4.1539 42.9227 5.09162C43.1741 6.02934 44.1375 6.58598 45.0756 6.3345L51.996 4.48015C47.9736 11.4698 41.3258 18.3543 33.2945 23.7588C23.2367 30.5269 12.0367 34.2543 1.75779 34.2543C0.78702 34.2543 0 35.0413 0 36.0121C0 36.9828 0.78702 37.7698 1.75779 37.7698Z" fill="#CDCBFF" />
                                        </g>
                                    </svg>
                                    <h6 className="mt-5 mb-0">
                                        Finance <br />
                                        solutions
                                    </h6>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 offset-lg-1 col-md-12">
                            <span className="fs-7 fw-medium bg-primary px-2 py-1 text-dark text-capitalize">since from 1990</span>
                            <h2 className="my-3 text-anime-style-2">Solutions today for tomorrow’s success</h2>
                            <p className="pb-6 border-bottom">“ In the new era of technology we are look in the future with certainty pride for our company and business. we a consider all the driver of two of main financial change ”</p>
                            <Link href="/services-details" className="btn btn-primary mt-6" data-aos="fade-up">
                                read more
                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                    <g clipPath="url(#clip0_1020_1202)">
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
