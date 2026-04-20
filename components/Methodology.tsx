import Image from "next/image";

export default function Methodology() {
  return (
    <section id="fmge-methodology" className="relative py-24 bg-slate-50 overflow-hidden transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="flex flex-col items-center text-center mb-20">
          <div className="w-full max-w-[768px] min-h-[40px] flex items-center justify-center text-4xl font-extrabold text-[#002B5B] mb-6 tracking-tight uppercase">
            PHƯƠNG PHÁP SƯ PHẠM <span className="text-[#00AEEF] ml-2">F.M.G.E</span>
          </div>
          <div className="w-full max-w-[768px] min-h-[128px] flex items-center justify-center text-xl text-black leading-relaxed font-light">
            Phương pháp sư phạm F.M.G.E được áp dụng xuyên suốt trong quá trình đào tạo, từ những nhiệm vụ
            nhỏ đến việc hoàn thành những dự án. Nhờ vậy, học viên có thể nâng cao chất lượng học tập một cách hiệu quả và phát
            triển tư duy học tập chủ động.
          </div>
        </div>

        <div className="relative min-h-[400px] md:min-h-[600px] flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_680px_1fr] gap-y-12 w-full relative z-10">
            <div className="flex flex-col gap-y-32 md:pr-10 lg:pr-0">
              <div className="text-left md:text-right group transition-all duration-300 hover:translate-y-[-4px]">
                <h3 className="text-xl font-bold text-black mb-3 uppercase tracking-wider">Full Demonstration</h3>
                <p className="text-base text-black font-normal leading-relaxed">
                  Tất cả kỹ năng đều được giới thiệu chi tiết và sinh động trước khi chuyển sang thực hành.
                  Giảng viên thực hành trực tiếp, hướng dẫn bằng video và thảo luận nhóm.
                </p>
              </div>

              <div className="text-left md:text-right group transition-all duration-300 hover:translate-y-[-4px]">
                <h3 className="text-xl font-bold text-black mb-3 uppercase tracking-wider">Evaluation 360</h3>
                <p className="text-base text-black font-normal leading-relaxed">
                  Đánh giá toàn diện và liên tục qua Test 360, Mini Task, Weekly Project,
                  Milestone Exam, Milestone Project và Review Hackathon.
                </p>
              </div>
            </div>

            <div className="hidden lg:block w-[680px]"></div>

            <div className="flex flex-col gap-y-32 md:pl-10 lg:pl-0">
              <div className="text-left group transition-all duration-300 hover:translate-y-[-4px]">
                <h3 className="text-xl font-bold text-black mb-3 uppercase tracking-wider">Micro Coaching</h3>
                <p className="text-base text-black font-normal leading-relaxed">
                  Bài học được chia nhỏ với hướng dẫn chi tiết từng bước.
                  Các hình thức bao gồm: Mentor 1-1, AI TechLead, và Pie Step-By-Step Coach.
                </p>
              </div>

              <div className="text-left group transition-all duration-300 hover:translate-y-[-4px]">
                <h3 className="text-xl font-bold text-black mb-3 uppercase tracking-wider">Guide Self-Practice</h3>
                <p className="text-base text-black font-normal leading-relaxed">
                  Học tập chủ động, linh hoạt kết hợp hướng dẫn và hỗ trợ bởi mentor,
                  AI TechLead để đảm bảo tiến độ và chất lượng cho học viên.
                </p>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 hidden lg:flex items-center justify-center pointer-events-none select-none z-0">
            <div className="relative w-[640px] h-[670px] flex items-center justify-center transition-all duration-500">
              <div className="absolute inset-0 border-[1px] border-[#0160A3]/10 rounded-full scale-110"></div>
              <Image src="/assets/vongtron.png" alt="Methodology Vector" fill className="object-contain drop-shadow-2xl" sizes="640px" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
