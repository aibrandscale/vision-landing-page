"use client";

import { useState } from "react";
import { Banner } from "@/components/ui/banner";
import { Hero } from "@/components/Hero";
import { PartnersStrip } from "@/components/PartnersStrip";
import { Services } from "@/components/Services";
import { WhyUs } from "@/components/WhyUs";
import { Features } from "@/components/ui/features-8";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { ApplyModal } from "@/components/ApplyModal";

export default function Page() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <>
      <Banner
        variant="normal"
        className="bg-white text-black"
      >
        🚀 Готов ли си да увеличиш продажбите си?
      </Banner>
      <main className="flex-1">
        <Hero onApply={openModal} />
        <PartnersStrip />
        <Services onApply={openModal} />
        <WhyUs />
        <Features />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <ApplyModal open={modalOpen} onClose={closeModal} />
    </>
  );
}
