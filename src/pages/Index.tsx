import React from "react";
import HeroSection from "../components/HeroSection";
import Partners from "../components/Partners";
import Process from "../components/Process";
import Opportunities from "../components/Opportunities";
import JobProgress from "../components/JobProgress";
import TestimonialsSection from "../components/TestimonialsSection";
import Faqs from "../components/Faqs";

const Index: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <Partners />
      <Process />
      <Opportunities />
      <JobProgress />
      <TestimonialsSection />
      <Faqs />
    </div>
  );
};

export default Index;
