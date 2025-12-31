import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import HeroSection from './components/HeroSection';
import ClientLogoCarousel from './components/ClientLogoCarousel';
import ProjectShowcase from './components/ProjectShowcase';
import TestimonialSection from './components/TestimonialSection';
import SkillsVisualization from './components/SkillsVisualization';
import BlogPreview from './components/BlogPreview';
import CTASection from './components/CTASection';

const Homepage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>MikeDev Pro - Production-Ready Full-Stack Developer | React, Node.js Expert</title>
        <meta 
          name="description" 
          content="Senior Full-Stack Engineer specializing in scalable web applications. 8+ years building production-grade solutions for startups and enterprises. React, Node.js, AWS expert." 
        />
        <meta 
          name="keywords" 
          content="full-stack developer, React developer, Node.js expert, web application development, scalable solutions, startup CTO, technical consultant" 
        />
        <meta property="og:title" content="MikeDev Pro - Production-Ready Full-Stack Developer" />
        <meta 
          property="og:description" 
          content="Senior Full-Stack Engineer building scalable solutions for growth-stage startups and enterprise clients." 
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://mikedev.pro/homepage" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <HeroSection />
          <ClientLogoCarousel />
          <ProjectShowcase />
          <SkillsVisualization />
          <TestimonialSection />
          <BlogPreview />
          <CTASection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Homepage;