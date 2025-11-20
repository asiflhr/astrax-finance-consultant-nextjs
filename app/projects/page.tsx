import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/projects/Section1";
import Section2 from "@/components/sections/projects/Section2";
import PageHeader from "@/components/sections/PageHeader";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Case study" banner="banner-2.png" />
                <Section1 />
                <Section2 />
            </Layout>
        </>
    );
}
