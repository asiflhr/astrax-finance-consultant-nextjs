"use client";

import { useState } from "react";
import ModalVideo from "react-modal-video";
import "react-modal-video/css/modal-video.css";
import Link from "next/link";

export default function Section2() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/*finance-consultant projects section 3*/}
            <section className="finance-consultant-projects-section-3 position-relative overflow-hidden pb-120">
                <div className="container">
                    <div className="text-center position-relative z-1 py-120 bg-primary overflow-hidden">
                        <div className="position-relative z-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width={60} height={60} viewBox="0 0 60 60" fill="none">
                                <path d="M24.7266 31.7578H35.2734V35.2734H24.7266V31.7578Z" fill="#001D21" />
                                <path d="M48.6772 35.2742H38.7891V37.032C38.7891 38.0034 38.0026 38.7898 37.0312 38.7898H22.9688C21.9974 38.7898 21.2109 38.0034 21.2109 37.032V35.2742H11.3228C9.04999 35.2742 7.03995 33.8254 6.32034 31.6693L0 12.7051V51.0945C0 54.0022 2.36572 56.368 5.27344 56.368H54.7266C57.6343 56.368 60 54.0022 60 51.0945V12.7065L53.6792 31.6693C52.9601 33.8254 50.95 35.2742 48.6772 35.2742Z" fill="#001D21" />
                                <path opacity="0.4" d="M37.0302 3.63281H22.9677C20.06 3.63281 17.6943 5.99854 17.6943 8.90625V10.6641H3.02344L9.65323 30.5562C9.89355 31.2753 10.5646 31.7578 11.3218 31.7578H21.2099V30C21.2099 29.0286 21.9964 28.2422 22.9677 28.2422H37.0302C38.0016 28.2422 38.7881 29.0286 38.7881 30V31.7578H48.6762C49.4333 31.7578 50.1044 31.2753 50.3448 30.5562L56.975 10.6641H42.3037V8.90625C42.3037 5.99854 39.938 3.63281 37.0302 3.63281ZM21.2099 10.6641V8.90625C21.2099 7.93625 21.9977 7.14844 22.9677 7.14844H37.0302C38.0002 7.14844 38.7881 7.93625 38.7881 8.90625V10.6641H21.2099Z" fill="#001D21" />
                            </svg>
                            <h2 className="pt-4 text-anime-style-3">
                                Astrax on a journey of <br />
                                learning and skill-building today
                            </h2>
                            <p className="text-dark py-3">Build your next landing page fast &amp; easy</p>
                            <div className="d-flex align-items-center flex-wrap gap-4 justify-content-center">
                                <Link
                                    href="#"
                                    data-aos="fade-up"
                                    data-aos-delay={200}
                                    className="btn btn-white popup-video"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setIsOpen(true);
                                    }}
                                >
                                    <span className="text-dark">Watch free tutorial</span>
                                </Link>
                                <Link href="/contact" data-aos="fade-up" data-aos-delay={400} className="btn btn-dark">
                                    get started now
                                </Link>
                            </div>
                        </div>
                        <div className="position-absolute bottom-0 end-0 me-lg-10 pt-5 z-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width={679} height={525} viewBox="0 0 679 525" fill="none">
                                <path d="M64.6699 618.947V231.51L339.471 74.4863L614.34 231.51V544.461L339.471 701.514L194 618.375V306.559L339.471 223.43L485 306.559V469.402L339.471 552.541L323.34 543.326V381.627L404.645 335.145L339.471 297.916L258.67 344.117V580.836L339.471 627.027L549.67 506.912V269.049L339.471 148.973L129.34 269.049V655.885L339.471 776L679 582V194L339.471 0L0 194V582L64.6699 618.947Z" fill="#D6D5FF" />
                            </svg>
                        </div>
                    </div>
                </div>
            </section>
            <ModalVideo channel="youtube" isOpen={isOpen} videoId="2GOTlI8pYeo" onClose={() => setIsOpen(false)} />
        </>
    );
}
