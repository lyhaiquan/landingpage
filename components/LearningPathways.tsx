import React from "react";
import Image from "next/image";

const pathwaysData = [
  {
    id: 1,
    tagText: "Lộ trình sự nghiệp",
    tagBg: "bg-blue-50 text-[#0160A3]",
    title: "Lộ trình sự nghiệp Phân tích Kinh doanh dành cho người mới",
    description:
      "Lộ trình sự nghiệp Phân tích Kinh doanh dành cho người mới (Business Intelligence Analyst) bao gồm: các kỹ năng làm việc cơ bản và các kỹ năng thu thập, phân tích...",
    courseCount: "7 khoá học",
    level: "Mới bắt đầu",
    duration: "119 giờ",
  },
  {
    id: 2,
    tagText: "Lộ trình kỹ năng",
    tagBg: "bg-blue-50 text-[#0160A3]",
    title: "Phân tích Kinh doanh bằng ngôn ngữ Python",
    description:
      "Sử dụng Python để xử lý, làm sạch và tìm kiếm cơ hội tăng trưởng từ kho dữ liệu sẵn có của công ty.",
    courseCount: "7 khoá học",
    level: "Mới bắt đầu",
    duration: "102 giờ",
  },
  {
    id: 3,
    tagText: "Lộ trình SCI",
    tagBg: "bg-pink-50 text-pink-600",
    title: "DNU - Ngành Quản trị kinh doanh",
    description:
      "Nhóm kỹ năng số trang bị cho người làm quản trị kinh doanh khả năng phân tích dữ liệu, trình bày thông tin chiến lược...",
    courseCount: "14 khoá học",
    level: "Mới bắt đầu",
    duration: "360 giờ",
  },
  {
    id: 4,
    tagText: "Khoá học",
    tagBg: "bg-blue-50 text-[#0160A3]",
    title: "Trình bày dữ liệu với Power BI",
    description:
      "Khả năng kết nối, xử lý và trực quan hóa dữ liệu bằng Power BI, tạo ra các báo cáo và dashboard tương tác...",
    courseCount: "1 khoá học",
    level: "Mới bắt đầu",
    duration: "30 giờ",
  },
  {
    id: 5,
    tagText: "Project",
    tagBg: "bg-emerald-50 text-emerald-600",
    title: "A Visual History of Nobel Prize Winners",
    description:
      "Phân tích và trực quan hóa dữ liệu về những người đoạt giải Nobel qua các năm với Python",
    courseCount: "1 khoá học",
    level: "Mới bắt đầu",
    duration: "2 giờ",
  },
  {
    id: 6,
    tagText: "Khoá học",
    tagBg: "bg-blue-50 text-[#0160A3]",
    title: "Python cơ bản cho phát triển web",
    description:
      "Khả năng xây dựng ứng dụng web bằng Python — từ thiết kế API đến triển khai dự án thực tế trên nền tảng Django.",
    courseCount: "1 khoá học",
    level: "Trung cấp",
    duration: "50 giờ",
  },
];

export default function LearningPathways() {
  return (
    <section
      id="learning-pathways"
      className="py-24 bg-[#F9FAFB] px-4 md:px-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-[32px] md:text-[40px] font-bold text-[#101828] mb-8 leading-tight mx-auto w-full md:w-[768px] md:h-[80px] flex items-center justify-center">
            Mở rộng cơ hội nghề nghiệp với các khóa học phổ biến
          </div>

          {/* Tabs Menu */}
          <div
            className="flex flex-wrap justify-center gap-3 border-b border-gray-200 mb-12"
            id="pathway-tabs"
          >
            <button className="pb-4 px-2 text-sm font-semibold text-[#0160A3] border-b-2 border-[#0160A3] transition-all whitespace-nowrap">
              Tất cả
            </button>
            <button className="pb-4 px-2 text-sm font-medium text-[#667085] hover:text-[#0160A3] transition-all whitespace-nowrap">
              Khoá học
            </button>
            <button className="pb-4 px-2 text-sm font-medium text-[#667085] hover:text-[#0160A3] transition-all whitespace-nowrap">
              Lộ trình kỹ năng
            </button>
            <button className="pb-4 px-2 text-sm font-medium text-[#667085] hover:text-[#0160A3] transition-all whitespace-nowrap">
              Lộ trình sự nghiệp
            </button>
            <button className="pb-4 px-2 text-sm font-medium text-[#667085] hover:text-[#0160A3] transition-all whitespace-nowrap">
              Lộ trình SCI
            </button>
          </div>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1100px] mx-auto">
          {pathwaysData.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-[20px] border border-gray-200 p-4 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col w-full max-w-[350px] min-h-[374px] mx-auto relative"
            >
              <div className="mb-4">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${item.tagBg}`}
                >
                  {item.tagText}
                </span>
              </div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-[#101828] leading-tight group-hover:text-[#0160A3] transition-colors pr-4 line-clamp-2">
                  {item.title}
                </h3>
                <div className="p-2 border border-gray-100 rounded-lg shadow-sm group-hover:border-blue-200 group-hover:shadow-md transition-all">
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
                    className="text-gray-400 group-hover:text-[#0160A3] transition-all flex-shrink-0"
                  >
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </div>
              </div>
              <p className="text-[#475467] text-xs leading-relaxed mb-6 line-clamp-3">
                {item.description}
              </p>
              <div className="mt-auto space-y-3 pt-4 border-t border-gray-50">
                <div className="flex items-center gap-3 text-[#475467]">
                  <div className="p-2 border border-gray-100 rounded-lg shadow-sm group-hover:border-blue-200 transition-all">
                    <img
                      src="/assets/browser.svg"
                      alt="courses"
                      className="w-4 h-4"
                    />
                  </div>
                  <span className="text-xs font-medium">
                    {item.courseCount}
                  </span>
                </div>
                <hr className="border-t border-dashed border-gray-300 my-4" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[#475467]">
                    <div className="p-2 border border-gray-100 rounded-lg shadow-sm group-hover:border-blue-200 transition-all">
                      <img
                        src="/assets/bar-chart-12.svg"
                        alt="level"
                        className="w-4 h-4"
                      />
                    </div>
                    <span className="text-xs font-medium">{item.level}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#475467]">
                    <div className="p-2 border border-gray-100 rounded-lg shadow-sm group-hover:border-blue-200 transition-all">
                      <img
                        src="/assets/clock.svg"
                        alt="duration"
                        className="w-4 h-4"
                      />
                    </div>
                    <span className="text-xs font-medium">{item.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Action Button */}
        <div className="mt-8 flex justify-center">
          <button className="px-8 py-3 bg-[#0160A3] text-white font-bold rounded-lg hover:opacity-90 transition-all flex items-center justify-center">
            Khám phá tất cả khoá học
          </button>
        </div>
      </div>
    </section>
  );
}
