import { CallToAction } from "@/components/landing/sections/call-to-action";
import { Faqs } from "@/components/landing/sections/faqs";
import Features from "@/components/landing/sections/features";
import Footer from "@/components/landing/sections/footer";
import { Hero } from "@/components/landing/sections/hero";
import { HowItWorks } from "@/components/landing/sections/how-it-works";
import Introduction from "@/components/landing/sections/introduction";
import { Navbar } from "@/components/landing/sections/navbar";

export default function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <Introduction />
            <Features />
            <HowItWorks />
            <Faqs />
            <CallToAction />
            <Footer />
        </>
    );
}
