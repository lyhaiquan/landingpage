"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Trần Trịnh Phương Anh",
      text: `"Phương Anh thích máy tính, biết tiếng Anh, muốn học một số kỹ năng làm lập trình vì mình thấy ngành này tiềm năng."\n\nMình chọn Onschool vì lộ trình đào tạo bài bản và đầy đủ. Mình đã có một trải nghiệm chuyển ngành lập trình tích cực và đã tìm thấy một công việc phù hợp với sở thích và năng lực của mình.`,
      image: "/assets/PhuongAnh.png",
    },
    {
      name: "Võ Nguyễn Minh Trung",
      text: `"Trung thấy Onschool có lộ trình ngắn, phương pháp học Learning by doing học liên tục rất phù hợp với người chuyển ngành như Trung."\n\nHọc ở đây thấy rất nhanh, áp lực về thách thức hoàn thành dự án nhưng rất sung sướng khi nhìn thấy thành quả.`,
      image: "/assets/Trung.png",
    },
    {
      name: "Nguyễn Văn Chương",
      text: `"Chương trình học ở Onschool là học thông qua thực chiến, dựa trên các dự án thực tế nên khi bắt tay vào công việc mình làm được việc ngay."\n\nCác thầy và admin hỗ trợ rất nhiệt tình trong suốt quá trình học, giúp mình vượt qua các rào cản kỹ thuật.`,
      image: "/assets/VNChuong.png",
    },
    {
      name: "Đỗ Khánh Linh",
      text: `"Linh thấy mình có được nhiều kỹ năng mềm chuyên dụng về dữ liệu và kỹ năng sống còn như làm việc với các công cụ AI để phân tích dữ liệu khách hàng."\n\nĐây thực sự là bước ngoặt lớn trong sự nghiệp của mình, giúp mình tự tin hơn hẳn.`,
      image: "/assets/DKLinh.png",
    },
    {
      name: "Học viên Onschool",
      text: `"Chương trình đào tạo chất lượng, mang tính ứng dụng cao giúp mình có thể tiếp thu kiến thức và áp dụng vào công việc ngay lập tức."\n\nCảm ơn đội ngũ giảng viên và nền tảng đã tạo ra một môi trường học tập tuyệt vời.`,
      image: "/assets/Trung.png",
    },
  ];

  // Nhân bản mảng để Swiper có đủ thẻ rải kín màn hình 1920px (tránh lỗi khoảng trắng)
  const extendedTestimonials = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="py-24 bg-[#0072BC] overflow-hidden">
      {/* KHUNG TIÊU ĐỀ */}
      <div className="max-w-7xl mx-auto px-4 w-full relative mb-4">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Cảm hứng từ hành trình học tập của học viên
          </h2>
        </div>
      </div>

      <div className="w-full relative">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={32}
          slidesPerView={"auto"} // Cho phép thẻ giữ nguyên kích thước gốc
          loop={true}
          centeredSlides={true}
          initialSlide={2}
          grabCursor={true}
          navigation={{
            nextEl: ".swiper-button-next-testimonials",
            prevEl: ".swiper-button-prev-testimonials",
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          // FIX QUAN TRỌNG NHẤT Ở ĐÂY:
          // pt-[70px] để chứa cái avatar trồi lên 50px
          // pb-[50px] để chứa cái shadow đổ xuống
          className="!pt-[70px] !pb-[50px]"
        >
          {extendedTestimonials.map((item, index) => (
            <SwiperSlide
              key={`${index}-${item.name}`}
              // KHÓA KÍCH THƯỚC: Ép chuẩn 384px để Swiper tự động cắt đúng 1 nửa ở mép màn hình
              className="!w-full max-w-[384px] sm:!w-[384px] !h-auto flex justify-center transition-transform duration-300"
            >
              {/* ĐÃ XÓA mt-10 mb-4: Dùng khoảng không gian padding của Swiper thay thế */}
              <div className="relative w-full h-full min-h-[368px] bg-white rounded-[2rem] flex flex-col shadow-2xl transition-transform duration-300 hover:-translate-y-2 border border-gray-100">
                {/* Avatar trồi lên */}
                <div className="absolute top-0 left-10 w-[100px] h-[100px] rounded-full border-4 border-white shadow-xl -translate-y-1/2 overflow-hidden z-20 bg-white">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={100}
                    height={100}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 pt-16 px-8 pb-8 mx-3 flex flex-col justify-between">
                  <div className="flex-grow">
                    <p className="text-gray-600 text-[16px] leading-relaxed mb-6 font-medium whitespace-pre-line overflow-hidden line-clamp-6 text-ellipsis">
                      {item.text}
                    </p>
                  </div>
                  <div className="mt-auto">
                    <h4 className="text-lg font-bold text-gray-900">
                      {item.name}
                    </h4>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Nút Điều Hướng */}
        <div className="flex justify-center md:justify-end gap-4 w-full px-4 md:pr-[80px]">
          <div className="swiper-button-prev-testimonials flex items-center justify-center w-[52px] h-[51px] bg-white rounded-full text-[#002d40] transition-colors hover:bg-[#00aef0] hover:text-white cursor-pointer shadow-lg z-10 relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </div>
          <div className="swiper-button-next-testimonials flex items-center justify-center w-[52px] h-[51px] bg-white rounded-full text-[#002d40] transition-colors hover:bg-[#00aef0] hover:text-white cursor-pointer shadow-lg z-10 relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
