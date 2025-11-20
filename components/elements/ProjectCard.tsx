// components/ProjectCard.jsx
import Link from "next/link";

export default function ProjectCard({ link, delay, type, img, category, title }: any) {
    return (
        <div className={`filter-item col-12 col-lg-4 col-md-6 ${type}`}>
            <div className="card-team-finence-consultant mb-5 d-flex flex-column align-items-center overflow-hidden zoom-img" data-aos="fade-up" data-aos-delay={delay}>
                <Link href={link} className="position-relative align-items-center h-100">
                    <img src={`/assets/imgs/pages/finance-consultant/page-projects/${img}`} alt={title} />
                </Link>
                <div>
                    <p className="btn-text mt-5 text-uppercase fs-7 text-">{category}</p>
                    <Link href={link} className="mt-auto">
                        <h6 className="text-dark">{title}</h6>
                    </Link>
                </div>
            </div>
        </div>
    );
}
