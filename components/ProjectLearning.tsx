import Image from "next/image";

export default function ProjectLearning() {
  return (
    <section id="project-learning" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="w-full text-center md:px-[256px] mb-24">
          <span className="text-4xl font-semibold text-[#141414] tracking-tight">
            Learning by doing - Trải nghiệm học tập
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-semibold lg:text-3xl text-[#151616] leading-tight">
              Project based learning - Thực hành kỹ năng thông qua dự án thực tiễn
            </h2>
            <div className="space-y-4">
              {[
                "Học thông qua làm dự án",
                "Được coach theo từng task nhỏ",
                "Dùng ngay kỹ năng, công cụ vào công việc hàng ngày"
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <div className="mt-1 flex-shrink-0 w-6 h-6 flex items-center justify-center">
                    <Image src="/assets/check-circle.svg" alt="Check Icon" width={24} height={24} className="w-full h-full object-contain" />
                  </div>
                  <span className="text-lg text-gray-700 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full max-w-[600px] mx-auto lg:mx-0">
            <div className="absolute left-[5%] top-1/2 -translate-y-[calc(50%+10%)] z-10 w-[55%] h-auto">
              <Image src="/assets/tugiacmauxanh.png" alt="Blue Shape" width={310} height={374} className="w-full h-auto object-contain" />
            </div>
            <div className="absolute top-[8%] right-0 z-15 w-[30%] h-auto rotate-[-76deg]">
              <Image src="/assets/tamgiaccheo.png" alt="Pattern" width={182} height={182} className="w-full h-auto object-contain" />
            </div>
            <div className="absolute left-[12%] top-1/2 -translate-y-1/2 z-20 w-[78%] h-auto shadow-[0_35px_60px_-15px_rgba(0,0,0,0.4)] transition-transform duration-500 hover:scale-[1.02]">
              <Image src="/assets/bangthongke.png" alt="Dashboard" width={440} height={292} className="w-full h-auto object-cover rounded-[2vw]" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[4/3] w-full max-w-[650px] mx-auto lg:mx-0 order-2 lg:order-1">
            <div className="absolute left-[9%] top-[-24%] z-10 w-[75%] h-auto">
              <Image src="/assets/tugiacmauxanh1.png" alt="Large Blue Shape" width={500} height={500} className="w-full h-auto object-contain opacity-95" />
            </div>
            <div className="absolute left-[-5%] top-0 z-15 w-[50%] h-auto">
              <Image src="/assets/tugiacmauxanh2.png" alt="Small Blue Shape" width={300} height={300} className="w-full h-auto object-contain" />
            </div>
            <div className="absolute left-[-5%] top-[25%] rotate-[79deg] z-20 w-[12%] h-auto">
              <Image src="/assets/tamgiaccheo.png" alt="Pattern" width={100} height={100} className="w-full h-auto object-contain" />
            </div>
            <div className="absolute left-0 bottom-0 z-40 w-[542px] h-[455px] shadow-[0_45px_100px_-20px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-[1.01]">
              <Image src="/assets/manlaptop.png" alt="Laptop Screen" fill className="object-cover rounded-xl border-[2px] border-[#141414]" sizes="542px" />
            </div>
            <div className="absolute top-[-30%] right-[-10%] z-50 w-[18%] h-auto aspect-square flex items-center justify-center">
              <Image src="/assets/Elip.png" alt="Elip Background" fill className="object-contain" sizes="100px" />
              <Image src="/assets/ngoisao.png" alt="Star Icon" width={45} height={45} className="relative w-[45%] h-[45%] object-contain" />
            </div>
          </div>

          <div className="space-y-8 order-1 lg:order-2">
            <h2 className="text-3xl font-semibold lg:text-3xl text-[#151616] leading-tight">
              Guided Self-Practice - Học tập chủ động với AI và Mentor 1:1
            </h2>
            <div className="space-y-4">
              {[
                "Nâng cao hiệu quả học tập thông qua phương pháp học tập chủ động và cá nhân hóa.",
                "Tiết kiệm thời gian và chi phí với sự hỗ trợ của AI và Mentor.",
                "Tăng sự tương tác và gắn kết với Mentor 1:1."
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <div className="mt-1 flex-shrink-0 w-6 h-6 flex items-center justify-center">
                    <Image src="/assets/check-circle.svg" alt="Check Icon" width={24} height={24} className="w-full h-full object-contain" />
                  </div>
                  <span className="text-lg text-gray-700 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
