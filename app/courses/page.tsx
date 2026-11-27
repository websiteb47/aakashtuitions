import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CoursesClient } from "@/components/CoursesClient";
import { EnquiryBanner } from "@/components/EnquiryBanner";

export const metadata: Metadata = {
  title: "Courses & Programs",
  description:
    "Explore 1-on-1 home tuition programs at Aakash Bright Kids, Guntur: Early Education (LKG, UKG), School Education (Classes 1–10), Intermediate (1st & 2nd Year), Degree & Graduation, and IIT-JEE / IIIT Competitive Exams in Telugu & English mediums.",
};

export default function CoursesPage() {
  return (
    <div>
      <PageHero
        badge="Home Tuition Programs"
        breadcrumb="Courses"
        title="1-on-1 Home Tuition Programs from LKG to Graduation & Competitive Exams"
        description="Every program is taught right at your home in Telugu & English mediums with concept-based guidance, regular home tests, and dedicated tutor support."
      />
      <CoursesClient />
      <EnquiryBanner
        title="Not Sure Which Home Tutor Plan Fits Best?"
        subtitle="Call us at +91 77949 14477 or message on WhatsApp to match your child with the right subject tutor in Guntur."
      />
    </div>
  );
}

