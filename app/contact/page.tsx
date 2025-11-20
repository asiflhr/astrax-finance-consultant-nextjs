import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/contact/Section1";
import Section2 from "@/components/sections/contact/Section2";
import PageHeader2 from "@/components/sections/PageHeader2";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader2 title="Get in touch" />
                <Section1 />
                <Section2 />
            </Layout>
        </>
    );
}
