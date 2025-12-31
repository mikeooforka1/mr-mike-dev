import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import PhilosophySection from './components/PhilosophySection';
import SkillsSection from './components/SkillsSection';
import ProcessSection from './components/ProcessSection';
import PersonalSection from './components/PersonalSection';
import CTASection from './components/CTASection';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>About MR MIKE - Full-Stack Developer | MikeDev Pro</title>
        <meta
          name="description"
          content="Learn about Oforka Michael Chinonso (MR MIKE), a production-ready full-stack developer who bridges technical excellence with business acumen. Discover my journey, philosophy, and approach to building scalable solutions."
        />
        <meta
          name="keywords"
          content="full-stack developer, React developer, Node.js developer, web development, software engineer, technical consultant, startup developer, production-ready solutions"
        />
        <meta property="og:title" content="About MR MIKE - Full-Stack Developer | MikeDev Pro" />
        <meta
          property="og:description"
          content="Production-ready problem solver bridging technical excellence with business acumen. Building scalable solutions for growth-stage startups and enterprise clients."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://mikedev.pro/about" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6">
            <Breadcrumbs />
          </div>

          <HeroSection />
          <StorySection />
          <PhilosophySection />
          <SkillsSection />
          <ProcessSection />
          <PersonalSection />
          <CTASection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default About;