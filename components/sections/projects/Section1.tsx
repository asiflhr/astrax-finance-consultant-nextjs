"use client";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import ProjectCard from "@/components/elements/ProjectCard";
const projectsData = [
    {
        link: "/projects-details",
        delay: "0",
        type: "consultancy",
        img: "img-1.png",
        category: "technology",
        title: "Aladdin: unlocking the magic of imaginative design",
    },
    {
        link: "/projects-details",
        delay: "200",
        type: "consultancy finance",
        img: "img-2.png",
        category: "technology",
        title: "Titanic: navigating the highs and lows of design history",
    },
    {
        link: "/projects-details",
        delay: "400",
        type: "growth consultancy",
        img: "img-3.png",
        category: "technology",
        title: "The Shining: psychological impact in design",
    },
    {
        link: "/projects-details",
        delay: "0",
        type: "finance growth",
        img: "img-4.png",
        category: "technology",
        title: "Black Panther: exploring the influence on design",
    },
    {
        link: "/projects-details",
        delay: "200",
        type: "growth",
        img: "img-5.png",
        category: "technology",
        title: "Casablanca: timeless elegance in the world of design",
    },
    {
        link: "/projects-details",
        delay: "400",
        type: "consultancy finance",
        img: "img-6.png",
        category: "technology",
        title: "The Mandalorian: merging tradition and futuristic design",
    },
    {
        link: "/projects-details",
        delay: "0",
        type: "growth finance",
        img: "img-7.png",
        category: "technology",
        title: "Frozen: finding simplicity and beauty in design",
    },
    {
        link: "/projects-details",
        delay: "200",
        type: "growth consultancy",
        img: "img-8.png",
        category: "technology",
        title: "Sherlock Holmes: solving the mystery of good design",
    },
    {
        link: "/projects-details",
        delay: "400",
        type: "consultancy finance",
        img: "img-9.png",
        category: "technology",
        title: "The Umbrella Academy: creativity in design",
    },
    {
        link: "/projects-details",
        delay: "0",
        type: "growth consultancy",
        img: "img-10.png",
        category: "technology",
        title: "Narcos: the influence of culture on design narratives",
    },
    {
        link: "/projects-details",
        delay: "200",
        type: "growth consultancy",
        img: "img-11.png",
        category: "technology",
        title: "The Lion King: exploring the circle of life in design",
    },
    {
        link: "/projects-details",
        delay: "400",
        type: "consultancy",
        img: "img-12.png",
        category: "technology",
        title: "Moana: discovering cultural roots in design innovation",
    },
    {
        link: "/projects-details",
        delay: "0",
        type: "growth consultancy",
        img: "img-13.png",
        category: "technology",
        title: "Breaking Bad: the evolution of ideas in creative design",
    },
    {
        link: "/projects-details",
        delay: "200",
        type: "consultancy",
        img: "img-14.png",
        category: "technology",
        title: "La La Land: capturing emotion through design expression",
    },
    {
        link: "/projects-details",
        delay: "400",
        type: "finance consultancy",
        img: "img-15.png",
        category: "technology",
        title: "Star Wars: discovering the art and science of design",
    },
    {
        link: "/projects-details",
        delay: "0",
        type: "growth consultancy",
        img: "img-16.png",
        category: "technology",
        title: "Interstellar: pushing the boundaries of space and design",
    },
    {
        link: "/projects-details",
        delay: "200",
        type: "growth ",
        img: "img-17.png",
        category: "Roi growth",
        title: "The X-Files: uncovering the unknown in design theory",
    },
    {
        link: "/projects-details",
        delay: "400",
        type: "finance",
        img: "img-18.png",
        category: "technology",
        title: "Blade Runner: futuristic visions in modern design",
    },
];
const filters = [
    { label: "all course", value: "all" },
    { label: "finance", value: "finance" },
    { label: "consultancy", value: "consultancy" },
    { label: "roi growth", value: "growth" },
];

export default function Section1() {
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        AOS.init({ once: true });
    }, []);

    const filteredProjects = filter === "all" ? projectsData : projectsData.filter((project) => project.type.includes(filter));
    return (
        <>
            {/*finance-consultant projects section 2*/}
            <section className="finance-consultant-projects-section-2 position-relative overflow-hidden py-120">
                <div>
                    <div className="container">
                        {/* Filter Buttons */}
                        <div className="text-center mb-6">
                            <div className="button-group filter-button-group filter-menu-active">
                                {filters.map(({ label, value }, index) => (
                                    <button key={value} className={`btn btn-md btn-filter mb-2 me-2 ${filter === value ? "active" : ""}`} onClick={() => setFilter(value)} data-aos="fade-left" data-aos-delay={index * 200}>
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="container position-relative z-1">
                        <div className="masonary-active justify-content-between row">
                            {filteredProjects.map((project, index) => (
                                <ProjectCard key={index} {...project} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
