import ScrollAnimation from "./scroll-animation";

export default function WhatIDoCards() {
  return (
    <div className="flex flex-col gap-[24px] p-[12px] md:flex-row">
      <ScrollAnimation
        animation="slide-in-left"
        className="flex flex-col flex-1/2 gap-[10px] p-8 bg-card rounded-3xl shadow-sm border border-card"
      >
        <h4 className="p-[10px] text-center text-[24px] font-medium">
          Software Development
        </h4>
        <p className="text-[14px] text-justify lg:text-[16px]">{`I develop maintainable web applications using MVC architecture, with structured data models, clear backend logic and role-based access control (RBAC). Git and GitHub keep my code versioned and collaboration organized.`}</p>
      </ScrollAnimation>
      <ScrollAnimation
        animation="slide-in-left"
        className="flex flex-col flex-1/2 gap-[10px] p-8 bg-card rounded-3xl shadow-sm border border-card"
      >
        <h4 className="p-[10px] text-center text-[24px] font-medium">
          UX/UI Design
        </h4>
        <p className="text-[14px] text-justify lg:text-[16px]">{`I translate Figma wireframes into responsive, accessible interfaces, turning complex datasets into clear visualizations that support decisions.`}</p>
      </ScrollAnimation>
    </div>
  );
}
