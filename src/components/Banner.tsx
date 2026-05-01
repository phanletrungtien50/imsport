import {   useEffect, useState, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";

// Dùng ảnh ví dụ từ Unsplash
const banners = [
  {
    src: "https://pos.nvncdn.com/be3294-43017/bn/20251118_XZL55Fgi.gif?v=1763437372",
    alt: "Sports watch 1",
  },
  {
    src: "https://pos.nvncdn.com/be3294-43017/bn/20251028_lN2wwpFZ.gif?v=1761649256",
    alt: "Sports watch 2",
  },
  {
    src: "https://pos.nvncdn.com/be3294-43017/bn/20251118_XZL55Fgi.gif?v=1763437372",
    alt: "Sports running 3",
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const navigate = useNavigate();

  // Auto slide 5s, dừng khi hover hoặc chỉ 1 ảnh
  useEffect(() => {
    if (isHovering || banners.length <= 1) return;

    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearTimeout(timer);
  }, [current, isHovering]);

  const handleDotClick = (e: MouseEvent<HTMLButtonElement>, index: number) => {
    e.stopPropagation(); // không trigger click banner
    setCurrent(index);
  };

  const handleBannerClick = () => {
    // Placeholder: click banner quay về trang chủ
    navigate("/");
  };

  if (!banners.length) return null;

  return (
    <section
      className="w-full relative overflow-hidden cursor-pointer"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onClick={handleBannerClick}
    >
      {/* Stretch full width */}
      <img
        src={banners[current].src}
        alt={banners[current].alt}
        className="w-full h-[260px] md:h-[420px] lg:h-[520px] object-cover"
      />

      {/* Dots slide nếu có nhiều ảnh */}
      {banners.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={(e) => handleDotClick(e, index)}
              className={`w-3 h-3 rounded-full border transition-all ${
                index === current
                  ? "bg-white border-white"
                  : "bg-transparent border-white/60"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
