import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen hero-gradient overflow-hidden pt-24">
      <div className="absolute bottom-0 left-0 right-0 h-[45%] overflow-hidden">
        <div
          className="absolute w-[120%] h-40 bg-accent/20 -left-10"
          style={{ bottom: "30%", transform: "rotate(-6deg)" }}
        />
        <div
          className="absolute w-[120%] h-40 bg-accent/15 -left-10"
          style={{ bottom: "15%", transform: "rotate(-4deg)" }}
        />
        <div
          className="absolute w-[120%] h-40 bg-accent/10 -left-10"
          style={{ bottom: "0%", transform: "rotate(-3deg)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-12 grid-rows-12 gap-2 min-h-[calc(100vh-6rem)]">
        <div className="col-start-2 col-span-10 row-start-1 row-span-5 flex flex-col items-center justify-start gap-6">
          <h1 className="text-6xl font-bold text-[#0160A3] text-center leading-[72px] tracking-[-1.2px]">
            ONSCHOOL - MỞ KHÓA KỸ NĂNG - NÂNG TẦM SỰ NGHIỆP
          </h1>
          <p className="max-w-[800px] text-[#344054] text-center text-xl leading-[30px]">
            Phát triển các kỹ năng theo xu thế ứng dụng công nghệ vào thực tiễn
            – Mang lại kỹ năng làm việc thiết yếu cho hàng triệu người một cách
            hiệu quả
          </p>
          <button className="mt-4 bg-primary text-primary-foreground font-normal w-[171px] h-[60px] flex items-center justify-center rounded-lg hover:opacity-90 transition-opacity text-base">
            Bắt đầu ngay!
          </button>
        </div>

        <div className="col-start-2 col-span-10 row-start-6 row-span-8 relative z-20 flex justify-center items-start">
          <Image
            src="/assets/mainimg.png"
            alt="OnSchool students"
            width={640}
            height={400}
            className="w-[640px] z-10"
            style={{ height: "auto" }}
            priority
          />
          <div className="absolute top-[15%] left-[13%] w-[79px] h-[79px] rounded-full overflow-hidden avatar-ring z-20">
            <Image
              src="/assets/girl.png"
              alt="Student 1"
              width={79}
              height={79}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-[35%] left-[-5%] z-20">
            <Image
              src="/assets/cunhan.png"
              alt="Student 2"
              width={227}
              height={150}
              className="w-[227px]"
              style={{ height: "auto" }}
            />
          </div>
          <div className="absolute bottom-[5%] left-[0%] w-[55px] h-[55px] rounded-full overflow-hidden avatar-ring z-20">
            <Image
              src="/assets/cogiao.png"
              alt="Student 4"
              width={55}
              height={55}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-[15%] right-[20%] z-20">
            <Image
              src="/assets/laptop.png"
              alt="Student 5"
              width={79}
              height={79}
              className="w-[79px] h-[79px]"
            />
          </div>
          <div className="absolute top-[40%] right-[5%] z-20">
            <Image
              src="/assets/laptop1.png"
              alt="Student 3"
              width={147}
              height={100}
              className="w-[147px]"
              style={{ height: "auto" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
