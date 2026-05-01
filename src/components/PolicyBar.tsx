import { FaTruck, FaUndoAlt, FaHeadphonesAlt } from "react-icons/fa";

const POLICIES = [
  {
    id: 1,
    icon: <FaTruck size={28} />,
    text: "MIỄN PHÍ VẬN CHUYỂN (BILL > 1M)",
  },
  {
    id: 2,
    icon: <FaUndoAlt size={28} />,
    text: "ĐỔI TRẢ TRONG VÒNG 7 NGÀY",
  },
  {
    id: 3,
    icon: <FaHeadphonesAlt size={28} />,
    text: "SẢN PHẨM TRẢI NGHIỆM SẴN TẠI STORE",
  },
];

export default function PolicyBar() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* luôn 3 cột ngang */}
        <div className="grid grid-cols-3">
          {POLICIES.map((item, index) => (
            <div
              key={item.id}
              className={`
                flex flex-col md:flex-row
                items-center md:items-center
                justify-center md:justify-start
                gap-2 md:gap-3
                text-center md:text-left
                ${index !== 0 ? "border-l border-gray-200" : ""}
                px-3 md:px-6
              `}
            >
              {/* Icon */}
              <div className="text-black flex-shrink-0">
                {item.icon}
              </div>

              {/* Text */}
              <p className="text-xs md:text-sm font-medium leading-snug">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
