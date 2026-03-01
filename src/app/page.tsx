"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesGrid from "@/components/ServicesGrid";
import PricingTable from "@/components/PricingTable";
import AboutSection from "@/components/AboutSection";
import FooterTicker from "@/components/FooterTicker";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Wash & Fold");

  const openModal = (service = "Wash & Fold") => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#F4F7F6] font-sans selection:bg-[#00AEEF] selection:text-white pb-32">
      <Navbar onBookNow={() => openModal()} />
      <HeroSection onBookNow={() => openModal()} />
      <ProcessSection />
      <ServicesGrid onBookNow={() => openModal()} />
      <PricingTable onBookNow={() => openModal()} />
      <AboutSection onBookNow={() => openModal()} />
      <FooterTicker />

      <BookingModal
        isOpen={isModalOpen}
        onClose={closeModal}
        defaultService={selectedService}
      />
    </main>
  );
}
