import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { CATEGORY_LINKS } from '@/lib/constants';
import HeroSection from '@/components/become-a-seller/HeroSection';
import CommunitySection from '@/components/become-a-seller/CommunitySection';
import HowItWorksSection from '@/components/become-a-seller/HowItWorksSection';
import LearnFromFiverrSection from '@/components/become-a-seller/LearnFromFiverrSection';
import BuyerStoriesSection from '@/components/become-a-seller/BuyerStoriesSection';

const BecomeSellerPage = () => {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Header links={CATEGORY_LINKS} hideCategories={true} isSticky={false} />

            <main className="flex-1">
                <HeroSection />
                <CommunitySection />
                <HowItWorksSection />
                <LearnFromFiverrSection />
                <BuyerStoriesSection />
            </main>

            <Footer />
        </div>
    );
};

export default BecomeSellerPage;