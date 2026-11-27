import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { GalleryClient } from "@/components/GalleryClient";
import { EnquiryBanner } from "@/components/EnquiryBanner";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View classroom photos, teaching activities, faculty photos, and student activities (with permission) at Aakash Bright Kids, Guntur.",
};

export default function GalleryPage() {
  return (
    <div>
      <PageHero
        badge="Campus Gallery"
        breadcrumb="Gallery"
        title="Inside Aakash Bright Kids, Guntur"
        description="Explore our bright classrooms, interactive teaching sessions, dedicated faculty team, and student learning activities (shared with parent permission)."
      />
      <GalleryClient />
      <EnquiryBanner
        title="Want to Visit Our Classrooms in Person?"
        subtitle="Parents and students are welcome to visit our Guntur tuition centre during study hours."
      />
    </div>
  );
}

