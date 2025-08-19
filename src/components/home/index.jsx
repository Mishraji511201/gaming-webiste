import React from "react";
import { BannerSection, IndustrySection, OtherSection, RecentProjectsSection, TrendinGameSection } from "./sub-component";

const index = () => {
  return (
    <>
      <BannerSection />
      <TrendinGameSection />
      <OtherSection />
      <IndustrySection />
      <RecentProjectsSection />
    </>
  );
};

export default index;
