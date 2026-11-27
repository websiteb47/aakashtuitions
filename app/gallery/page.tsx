import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { GalleryClient } from "@/components/GalleryClient";
import { EnquiryBanner } from "@/components/EnquiryBanner";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View home study sessions, teaching activities, faculty & tutors, and student activities (with permission) at Aakash Bright Kids, Guntur.",
};

export default function GalleryPage() {
  return (
    <div>
      <PageHero
        badge="Home Tuition Gallery"
        breadcrumb="Gallery"
        title="Inside Our Home Tuition Sessions in Guntur"
        description="Explore our 1-on-1 home study sessions, interactive teaching activities, verified home tutors, and student learning activities (shared with parent permission)."
      />
      <GalleryClient />
      <EnquiryBanner
        title="Ready to Arrange 1-on-1 Home Tuition?"
        subtitle="Call +91 77949 14477 or message on WhatsApp to book a verified tutor for your home in Guntur."
      />
    </div>
  );
}

