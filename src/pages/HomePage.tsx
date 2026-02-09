import HeroSection from '../sections/HeroSection';
import FaithLedLearning from '../sections/FaithLedLearning';
import StatsSection from '../sections/StatsSection';
import ValuesBubbles from '../sections/ValuesBubbles';
import MoneyIslamicWay from '../sections/MoneyIslamicWay';
import HowItWorks from '../sections/HowItWorks';
import ProductShowcase from '../sections/ProductShowcase';
import LearnAsFamily from '../sections/LearnAsFamily';
import BarakahBox from '../sections/BarakahBox';
import OurImpact from '../sections/OurImpact';
import LookingAhead from '../sections/LookingAhead';
import SocialNewsletter from '../sections/SocialNewsletter';

const HomePage = () => {
    return (
        <main id="home">
            <HeroSection />
            <FaithLedLearning />
            <StatsSection />
            <ValuesBubbles />
            <MoneyIslamicWay />
            <HowItWorks />
            <ProductShowcase />
            <LearnAsFamily />
            <BarakahBox />
            <OurImpact />
            <LookingAhead />
            <SocialNewsletter />
        </main>
    );
};

export default HomePage;
