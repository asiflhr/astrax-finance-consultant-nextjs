import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/about/Section1";
import Section2 from "@/components/sections/about/Section2";
import Section3 from "@/components/sections/about/Section3";
import Section6 from "@/components/sections/home/Section6";
import PageHeader from "@/components/sections/PageHeader";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="About company" banner="banner-1.png" />
                <Section1 />
                <Section2 />
                <Section3 />
                <Section6 />
            </Layout>
        </>
    );
}
