import Footer5 from "@/components/footers/Footer5";
import Header1 from "@/components/headers/Header1";
import Contact from "@/components/common/Contact";
import Features from "@/components/homes/finance-advisor/Features";
import Hero from "@/components/homes/finance-advisor/Hero";
import Services from "@/components/homes/finance-advisor/Services";
import Choices from "@/components/homes/finance-advisor/Choices";



import React from "react";
export const metadata = {
  title:
    "Finance Advisor || Advitex - Finance and Business Consulting React Nextjs Template",
  description:
    "Advitex - Finance and Business Consulting React Nextjs Template",
};
export default function FinanceAdvisorPage() {
  return (
    <>
      <div className="primary-2">
        <div className="bg-color-primary">
          <Header1 enableSticky={false} />
          <Hero />
        </div>
        <div className="main-content">
          <Services />
            <Features />
              <Choices />
               <Contact />
        </div>
        <Footer5 />
      </div>
    </>
  );
}
