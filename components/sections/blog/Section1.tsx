import Link from "next/link";
const blogData = [
    {
        position: "left",
        date: "December 21, 2025",
        author: "Admin",
        link: "#",
        img: "img-1.png",
        category: "Consultancy",
        title: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable.",
        description: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.",
    },
    {
        position: "right",
        date: "December 21, 2025",
        author: "Admin",
        link: "#",
        img: "img-2.png",
        category: "Consultancy",
        title: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable.",
        description: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.",
    },
    {
        position: "left",
        date: "December 21, 2025",
        author: "Admin",
        link: "#",
        img: "img-3.png",
        category: "Consultancy",
        title: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable.",
        description: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.",
    },
    {
        position: "right",
        date: "December 21, 2025",
        author: "Admin",
        link: "#",
        img: "img-4.png",
        category: "Consultancy",
        title: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable.",
        description: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.",
    },
    {
        position: "left",
        date: "December 21, 2025",
        author: "Admin",
        link: "#",
        img: "img-5.png",
        category: "Consultancy",
        title: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable.",
        description: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.",
    },
    {
        position: "right",
        date: "December 21, 2025",
        author: "Admin",
        link: "#",
        img: "img-6.png",
        category: "Consultancy",
        title: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable.",
        description: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.",
    },
    {
        position: "left",
        date: "December 21, 2025",
        author: "Admin",
        link: "#",
        img: "img-7.png",
        category: "Consultancy",
        title: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable.",
        description: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.",
    },
    {
        position: "right",
        date: "December 21, 2025",
        author: "Admin",
        link: "#",
        img: "img-8.png",
        category: "Consultancy",
        title: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable.",
        description: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.",
    },
    {
        position: "left",
        date: "December 21, 2025",
        author: "Admin",
        link: "#",
        img: "img-9.png",
        category: "Consultancy",
        title: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable.",
        description: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.",
    },
    {
        position: "right",
        date: "December 21, 2025",
        author: "Admin",
        link: "#",
        img: "img-10.png",
        category: "Consultancy",
        title: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable.",
        description: "In addition to our core offerings, we are proud to incorporate socially responsible and sustainable practices into our investment and business strategies, ensuring that your success contributes positively to the world around you.",
    },
];

export default function Section1() {
    return (
        <>
            {/*finance-consultant projects section 2*/}
            <section className="finance-consultant-projects-section-2 position-relative overflow-hidden py-120">
                <div>
                    <div className="container position-relative z-1">
                        <div className="row">
                            {blogData.map(({ position, link, img, category, date, author, title, description }) => (
                                <div className="card mb-6 rounded-0" data-aos={`fade-${position}`}>
                                    <div className="row align-items-center">
                                        <div className="col-lg-4 ps-lg-0">
                                            <div className="position-relative">
                                                <Link href={link}>
                                                    <img className="rounded-0 w-100 img-fluid" src={`/assets/imgs/pages/finance-consultant/page-blog/${img}`} alt="AstraX" />
                                                </Link>
                                                <div className="position-absolute top-0 start-0 m-5 bg-white px-2 py-0">
                                                    <span className="fs-8 fw-bold">{category}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-lg-8">
                                            <div className="card-body h-100 p-5">
                                                <div className="d-flex card-news-information gap-4">
                                                    <div className="d-flex align-items-center gap-1">
                                                        <i className="fa-solid fa-calendar-days text-dark" />
                                                        <p className="mb-0">{date}</p>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-1">
                                                        <i className="fa-regular fa-user text-dark" />
                                                        <span className="opacity-50">By</span>
                                                        <Link href={link} className="mb-0 text-dark">
                                                            {author}
                                                        </Link>
                                                    </div>
                                                </div>

                                                <div className="card-news-title mt-3 mb-4">
                                                    <Link href={link}>
                                                        <h6 className="fw-semibold text-dark text-anime-style-1">{title}</h6>
                                                    </Link>
                                                </div>

                                                <p className="card-text wow img-custom-anim-top">{description}</p>

                                                <Link href={link} className="btn btn-outline-secondary mt-3 hover-up">
                                                    Read More
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#001D21" />
                                                    </svg>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
