import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/blog/Section1";
import Section2 from "@/components/sections/projects/Section2";
import PageHeader from "@/components/sections/PageHeader";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Blog & insights" banner="banner-6.png" />
                <Section1 />
                <Section2 />
            </Layout>
        </>
    );
}
