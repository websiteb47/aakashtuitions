import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CoursesClient } from "@/components/CoursesClient";
import { EnquiryBanner } from "@/components/EnquiryBanner";

export const metadata: Metadata = {
  title: "Courses & Programs",
  description:
    "Explore courses at Aakash Bright Kids, Guntur: Early Education (LKG, UKG), School Education (Classes 1–10), Intermediate (1st & 2nd Year), Degree & Graduation, and IIT-JEE / IIIT Competitive Exams in Telugu & English mediums.",
};

export default function CoursesPage() {
  return (
    <div>
      <PageHero
        badge="Courses & Programs"
        breadcrumb="Courses"
        title="Programs Designed for Every Stage from LKG to Graduation & Competitive Exams"
        description="Every course is offered in Telugu & English mediums with concept-based teaching, covered subjects clarity, regular tests, and direct enquiry support."
      />
      <CoursesClient />
      <EnquiryBanner
        title="Not Sure Which Batch Fits Best?"
        subtitle="Call us at +91 77949 14477 or message on WhatsApp for a free academic counselling session and batch recommendation."
      />
    </div>
  );
}

