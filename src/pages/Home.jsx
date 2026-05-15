import HeroWithPenShowcase from '../components/HeroWithPenShowcase';
import ReferralDashboard from '../components/ReferralDashboard';
import AwardWinnersGrid from '../components/AwardWinnersGrid';
import StudentBenefits from '../components/StudentBenefits';
import AwardTimeline from '../components/AwardTimeline';
import Footer from '../components/Footer';
import InfiniteMarquee from '../components/InfiniteMarquee';

export default function Home() {
  return (
    <>
      <HeroWithPenShowcase />
      <InfiniteMarquee />
      <AwardWinnersGrid />
      <StudentBenefits />
      <AwardTimeline />
      <Footer />
    </>
  );
}
