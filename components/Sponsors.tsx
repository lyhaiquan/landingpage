import Image from "next/image";

export default function Sponsors() {
  return (
    <section id="sponsors" className="pt-[96px] pb-16 bg-white grid-pattern relative">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center text-3xl font-bold text-[#252628] mb-[24px] mt-30">Đối tác Trường Đại học</div>
        <div className="flex flex-row justify-between items-center gap-6 mb-5">
          <div className="w-[280px] h-[100px] flex items-center justify-center overflow-hidden">
            <Image src="/assets/ĐaiNam.png" alt="University 1" width={280} height={100} className="max-w-full max-h-full object-contain p-2 scale-110" />
          </div>
          <div className="w-[280px] h-[100px] flex items-center justify-center overflow-hidden">
            <Image src="/assets/ChuVanAn.png" alt="University 2" width={280} height={100} className="max-w-full max-h-full object-contain p-2 scale-110" />
          </div>
          <div className="w-[280px] h-[100px] flex items-center justify-center overflow-hidden">
            <Image src="/assets/NgheAn.png" alt="University 3" width={280} height={100} className="max-w-full max-h-full object-contain p-2 scale-110" />
          </div>
          <div className="w-[280px] h-[100px] flex items-center justify-center overflow-hidden">
            <Image src="/assets/TraVinh.png" alt="University 4" width={280} height={100} className="max-w-full max-h-full object-contain p-2 scale-110" />
          </div>
          <div className="w-[280px] h-[100px] flex items-center justify-center overflow-hidden">
            <Image src="/assets/KinhKy.png" alt="University 5" width={280} height={100} className="max-w-full max-h-full object-contain p-2 scale-110" />
          </div>
        </div>

        <div className="flex justify-center gap-2 mb-12">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0077C2]"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#D1D5DB]"></span>
        </div>

        <div className="text-center text-3xl font-bold text-[#252628] mb-12">Đối tác Công ty Công nghệ</div>
        <div className="flex flex-row justify-between items-center gap-6 mb-16">
          <div className="w-[270px] h-[100px] flex items-center justify-center overflow-hidden">
            <Image src="/assets/FPT.png" alt="FPT logo" width={270} height={100} className="max-w-full max-h-full object-contain p-2 scale-110" />
          </div>
          <div className="w-[270px] h-[100px] flex items-center justify-center overflow-hidden">
            <Image src="/assets/NCS.png" alt="NCS logo" width={270} height={100} className="max-w-full max-h-full object-contain p-2 scale-110" />
          </div>
          <div className="w-[270px] h-[100px] flex items-center justify-center overflow-hidden">
            <Image src="/assets/TopRate.png" alt="TopRate logo" width={270} height={100} className="max-w-full max-h-full object-contain p-2 scale-110" />
          </div>
          <div className="w-[270px] h-[100px] flex items-center justify-center overflow-hidden">
            <Image src="/assets/GESO.png" alt="GESO logo" width={270} height={100} className="max-w-full max-h-full object-contain p-2 scale-110" />
          </div>
          <div className="w-[270px] h-[100px] flex items-center justify-center overflow-hidden">
            <Image src="/assets/TDCX.png" alt="TDCX logo" width={270} height={100} className="max-w-full max-h-full object-contain p-2 scale-110" />
          </div>
        </div>
      </div>
    </section>
  );
}
