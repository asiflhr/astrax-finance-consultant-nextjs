import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/services-details/Section1";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Single service" banner="banner-5.png" />
                <Section1 />
            </Layout>
        </>
    );
}
