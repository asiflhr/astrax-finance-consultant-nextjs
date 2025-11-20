import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/projects-details/Section1";
import PageHeader from "@/components/sections/PageHeader";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="ROI business grow" banner="banner-3.png" />
                <Section1 />
            </Layout>
        </>
    );
}
