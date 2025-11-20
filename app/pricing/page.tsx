import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/pricing/Section1";
import Section2 from "@/components/sections/pricing/Section2";
import PageHeader from "@/components/sections/PageHeader";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Price & plans" banner="banner-6.png" />
                <Section1 />
                <Section2 />
            </Layout>
        </>
    );
}
