import Layout from "@/components/layout/Layout";
import Section1S from "@/components/sections/services/Section1";
import Section2S from "@/components/sections/services/Section2";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/about/Section1";
import Section5 from "@/components/sections/home/Section5";
import Section2P from "@/components/sections/projects/Section2";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Our expertise" banner="banner-4.png" />
                <Section1S />
                <Section2S />
                <Section1 />
                <Section5 classList="border-top" />
                <Section2P />
            </Layout>
        </>
    );
}
