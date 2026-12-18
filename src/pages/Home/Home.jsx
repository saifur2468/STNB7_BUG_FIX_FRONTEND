import HeroSection from "../../components/Home/HeroSection";
import CoursesPreview from "../../components/Home/CoursesPreview";
import LiveCourseBenefits from "../../components/Home/LiveCourseBenefits";
import DownloadAppSection from "../../components/Home/DownloadAppSection";
import LearningRoadmap from "../../components/Home/LearningRoadmap";
import PricingSection from "../../components/Home/PricingSection";
import FAQSection from "../../components/Home/FAQSection";

export default function Home() {
    return (
        <div className="space-y-8 sm:space-y-12">
            <HeroSection />
            <CoursesPreview />
            <LiveCourseBenefits></LiveCourseBenefits>
            <LearningRoadmap></LearningRoadmap>
            <PricingSection></PricingSection>
            <FAQSection></FAQSection>
            <DownloadAppSection></DownloadAppSection>
        </div>
    );
}
