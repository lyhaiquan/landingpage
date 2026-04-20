import Image from "next/image";

export default function Staff() {
  const staffData = [
    {
      name: "Vũ Đăng Minh",
      experience: "Kinh nghiệm 07+ năm",
      title: "CTO - NSGEDU",
      image: "/assets/vudangminh.png",
    },
    {
      name: "Lê Mạnh Tuấn",
      experience: "Kinh nghiệm 17+ năm",
      title: "CEO - Xanh House",
      image: "/assets/lemanhtuan.png",
    },
    {
      name: "Lưu Quốc Tuấn",
      experience: "Kinh nghiệm 17+ năm",
      title: "Chairman - Toprate",
      image: "/assets/luuquoctuan.png",
    },
  ];

  return (
    <section
      id="staff"
      className="bg-[#F9FAF] px-4 md:px-20 overflow-hidden pt-24 pb-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="w-full max-w-[1280px] md:px-10 mt-10">
          <div className="mb-12 max-w-[800px]">
            <h2 className="text-4xl font-semibold text-gray-900 leading-tight">
              Lộ trình học do đội ngũ chuyên gia dày dặn kinh nghiệm thiết kế
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {staffData.map((staff, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden aspect-[3/4] group"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={staff.image}
                    alt={staff.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 m-6 p-6 bg-white/20 backdrop-blur-md border border-white/30">
                  <div className="relative z-10">
                    <div className="flex gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Image
                          key={i}
                          src="/assets/Star.svg"
                          alt="star"
                          width={20}
                          height={20}
                          className="w-5 h-5"
                        />
                      ))}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">
                      {staff.name}
                    </h3>
                    <p className="text-white/90 text-sm font-medium">
                      {staff.experience}
                    </p>
                    <p className="text-white/80 text-sm">{staff.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
