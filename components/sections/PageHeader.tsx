interface PageHeaderProps {
    title: string;
    banner: string;
}

export default function PageHeader({ title, banner }: PageHeaderProps) {
    return (
        <>
            {/*finance-consultant section-header-1*/}
            <section className="finance-consultant-section-header-1 position-relative">
                <div className="pt-250-keep pb-150 bg-green-5">
                    <div className="container position-relative z-1">
                        <div className="row align-items-center">
                            <div className="col-lg-5 col-md-12">
                                <span className="fs-7 fw-medium bg-primary px-2 py-1 text-dark text-capitalize">Solid solution for your business</span>
                                <h1 className="text-white my-3 text-anime-style-2">{title}</h1>
                            </div>
                            <div className="col-lg-6 offset-lg-1">
                                <p className="mb-0 text-white text-opacity-75 wow img-custom-anim-top">We consider all the drivers of change gives you the an blocks &amp; you need to change to create a truly professional website - so you can save time and stay focused to it.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="position-relative">
                    <div className="container position-relative z-1">
                        <div className="position-relative">
                            <img className="w-100" data-aos="flip-left" src={`assets/imgs/pages/finance-consultant/banner/${banner}`} alt="AstraX" />
                        </div>
                    </div>
                    <div className="position-absolute top-0 start-0 w-100 h-25 bg-green-5 z-0" />
                </div>
            </section>
        </>
    );
}
