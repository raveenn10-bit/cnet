import { DoctorNav } from "@/components/doctor/DoctorNav";
import { DoctorFooter } from "@/components/doctor/DoctorFooter";
import { ScrollProgress } from "@/components/motion";

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dr-site">
      <ScrollProgress color="#0F4C9C" />
      <a href="#dr-main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <DoctorNav />
      <main id="dr-main">{children}</main>
      <DoctorFooter />
    </div>
  );
}
