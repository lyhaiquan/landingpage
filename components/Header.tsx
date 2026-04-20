import Image from "next/image";
import Link from "next/link";
import { Search, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full pt-[18px] pb-[18px] pl-[152px] pr-20 flex items-center justify-between bg-transparent transition-all duration-300 sticky top-0 z-50">
      <div className="flex items-center w-[290px] h-[46px] gap-8">
        <div className="flex items-center">
          <Image
            src="/assets/Layer 1.svg"
            alt="Onschool Logo"
            width={120}
            height={32}
            className="object-contain"
            style={{ width: "auto", height: "32px" }}
          />
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="#"
            className="text-foreground font-medium hover:text-primary transition-colors whitespace-nowrap"
          >
            About Us
          </Link>
          <button className="flex items-center gap-1 text-foreground font-medium hover:text-primary transition-colors whitespace-nowrap">
            Skill Path <ChevronDown className="w-4 h-4" />
          </button>
        </nav>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center bg-card border border-border rounded-[10px] px-4 w-[208px] h-[44px]">
          <Search className="w-5 h-5 text-gray-500 mr-2 shrink-0" />
          <input
            type="text"
            placeholder="Tìm kiếm khoá học"
            className="bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground flex-1 h-full min-w-0"
          />
        </div>
        <div className="flex items-center gap-2 lg:gap-4">
          <button className="text-foreground font-medium hover:bg-muted transition-colors px-4 py-2 rounded-lg">
            Đăng nhập
          </button>
          <button className="bg-[#0160A3] text-white font-medium px-6 py-2 rounded-lg hover:opacity-90 transition-opacity">
            Đăng ký
          </button>
        </div>
      </div>
    </header>
  );
}
