import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Sponsors from "../components/Sponsors";
import Methodology from "../components/Methodology";
import LearningPathways from "../components/LearningPathways";
import ProjectLearning from "../components/ProjectLearning";
import Staff from "../components/Staff";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <div style={{ zoom: 1.3 }}>
        <Header />
        <main>
          <Hero />
          <div className="fixed bottom-[30px] right-[30px] z-[100]">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:scale-110 transition-transform duration-200"
            >
              <Image
                src="/assets/zalomessenger.png"
                alt="Zalo Chat"
                width={60}
                height={60}
                className="w-[60px] h-[60px] object-contain shadow-lg rounded-full"
              />
            </a>
          </div>
          <Sponsors />
          <section
            id="NavigateTo"
            className="relative w-full py-24 bg-[#0160A3] flex flex-col items-center justify-center overflow-hidden"
          >
            <div className="absolute inset-0 opacity-20 pointer-events-none grid-pattern invert overflow-hidden" />
            <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto">
              <div className="w-full max-w-[844px] min-h-[80px] flex items-center justify-center text-center">
                <h2 className="text-4xl font-extrabold text-white uppercase tracking-tight">
                  ONSCHOOL - MỞ KHÓA KỸ NĂNG - NÂNG TẦM SỰ NGHIỆP
                </h2>
              </div>
              <div className="w-full max-w-[768px] min-h-[96px] mt-5 flex items-center justify-center text-center">
                <p className="text-[17px] text-blue-50/90 font-normal leading-relaxed">
                  Mang lại kỹ năng làm việc thiết yếu cho hàng triệu người một
                  cách hiệu quả, bằng cách phát triển các kỹ năng theo xu thế
                  ứng dụng công nghệ vào thực tiễn và giúp hàng nghìn người có
                  thể chuyển ngành để có một sự nghiệp mới tốt hơn.
                </p>
              </div>
              <button className="mt-8 w-[262px] h-[48px] bg-white text-black font-bold rounded-lg border-[0.8px] border-white cursor-pointer flex items-center justify-center gap-2 group">
                Khám phá khóa học ngay
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </button>
            </div>
          </section>

          <Methodology />
          <ProjectLearning />
          <Staff />
          <LearningPathways />
        </main>
      </div>
      <Testimonials />
      <Footer />
    </>
  );
}
