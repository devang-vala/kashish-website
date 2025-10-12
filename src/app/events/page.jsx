"use client"
import React from "react";
import { NeoCard } from "@/components/ui/neo-card";

export default function EventsPage({
  title = "Treasure Hunt",
  subtitle = "An Exciting Adventure", 
  description = "Join us for a thrilling treasure hunt that will test your wits and teamwork. Explore hidden clues, solve puzzles, and discover the ultimate prize in this unforgettable event.",
  imgSrc = "/TreasureHunt.png",
  buttonText = "Explore More",
  href = "#",
}) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f5f5f7]">
      <NeoCard
        title={title}
        subtitle={subtitle}
        description={description}
        imgSrc={imgSrc}
        imgAlt={title}
        buttonText={buttonText}
        buttonVariant="default"
        href={href}
      />
    </div>
  );
}
