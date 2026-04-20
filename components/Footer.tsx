import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0072BC] text-white pt-16 pb-8 px-4 md:px-[152px]">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Logo & Slogan */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="inline-block">
              {/* Giả định Logo trắng, dùng tạm Layer 1, css invert có thể dùng nếu logo đen */}
              <Image
                src="/assets/Layer 1.svg"
                alt="Onschool Logo"
                width={140}
                height={38}
                className="brightness-0 invert"
                style={{ width: "auto", height: "40px" }}
              />
            </Link>
            <p className="text-white/90 text-lg">
              Mở khóa kỹ năng - Nâng tầm sự nghiệp
            </p>
          </div>

          {/* Column 2: Khóa học */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white/70 font-medium text-[18px] mb-2">
              Khoá học
            </h4>
            <Link
              href="#"
              className="text-[17px] font-medium hover:text-white/80 transition-colors"
            >
              Lộ trình Sự nghiệp
            </Link>
            <Link
              href="#"
              className="text-[17px] font-medium hover:text-white/80 transition-colors"
            >
              Lộ trình Kỹ năng
            </Link>
            <Link
              href="#"
              className="text-[17px] font-medium hover:text-white/80 transition-colors"
            >
              Lộ trình SCI
            </Link>
            <Link
              href="#"
              className="text-[17px] font-medium hover:text-white/80 transition-colors"
            >
              Khoá học
            </Link>
            <Link
              href="#"
              className="text-[17px] font-medium hover:text-white/80 transition-colors"
            >
              Dự án
            </Link>
          </div>

          {/* Column 3: Công ty */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white/70 font-medium text-[18px] mb-2">
              Công ty
            </h4>
            <Link
              href="#"
              className="text-[17px] font-medium hover:text-white/80 transition-colors"
            >
              Về chúng tôi
            </Link>
            <Link
              href="#"
              className="text-[17px] font-medium hover:text-white/80 transition-colors"
            >
              Liên hệ
            </Link>
          </div>

          {/* Column 4: Pháp lý */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white/70 font-medium text-[18px] mb-2">
              Pháp lý
            </h4>
            <Link
              href="#"
              className="text-[17px] font-medium hover:text-white/80 transition-colors"
            >
              Điều khoản & Điều kiện
            </Link>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-white/10 pt-8 mt-12 pb-8 text-[17px]">
          <div className="flex items-center gap-4">
            <p className="text-[#a5d8f3]">
              © 2024 Onschool. All rights reserved.
            </p>
            <div className="flex items-center gap-3 ml-2">
              <Link
                href="#"
                className="hover:opacity-80 transition-opacity flex items-center justify-center"
              >
                <Image
                  src="/assets/In.svg"
                  alt="LinkedIn"
                  width={24}
                  height={24}
                  className="w-5 h-5 brightness-0 invert"
                />
              </Link>
              <Link
                href="#"
                className="hover:opacity-80 transition-opacity flex items-center justify-center"
              >
                <Image
                  src="/assets/Facebook.svg"
                  alt="Facebook"
                  width={24}
                  height={24}
                  className="w-[22px] h-[22px] brightness-0 invert"
                />
              </Link>
            </div>
          </div>
          <div className="text-[#a5d8f3]">Hotline: +84 865 341 018</div>
        </div>
      </div>
    </footer>
  );
}
