// src/pages/ProductDetailPage.tsx
import { useState, useMemo, type MouseEvent, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProductDetail, getRelatedProducts } from "../api/product.api";
import { FiHeart } from "react-icons/fi";
import {
  BsChevronUp,
  BsChevronDown,
  BsChevronLeft,
  BsChevronRight,
} from "react-icons/bs";
import ProductDetailTabs from "../components/ProductDetailTabs";
import { useCart } from "../context/CartContext";
import ProductCarouselSection from "../components/ProductCarouselSection";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<any>(null);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    if (!id) return;
    getProductDetail(id).then(setProduct);
  }, [id]);

  // normalize images -> string[]
  const images: string[] = useMemo(() => {
    if (!product) return [];
    if (Array.isArray(product.images) && product.images.length > 0) {
      return product.images.map((it: any) =>
        typeof it === "string" ? it : it?.image || ""
      );
    }
    if ((product as any).imageUrl) return [(product as any).imageUrl];
    return [];
  }, [product]);


  const [currentIndex, setCurrentIndex] = useState(0);
  const [thumbStartIndex, setThumbStartIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  // zoom state
  const [isZooming, setIsZooming] = useState(false);
  const [zoomPos, setZoomPos] = useState({ xPct: 50, yPct: 50 });

  if (!product) {

    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <p className="mb-4">Không tìm thấy sản phẩm.</p>
        <Link to="/" className="text-blue-600 hover:underline">
          Về trang chủ
        </Link>
      </div>
    );
  }

  // số thumb hiển thị
  const DESKTOP_VISIBLE = 3;
  const MOBILE_VISIBLE = 4;

  const handleThumbClick = (index: number) => {
    setCurrentIndex(index);
  };

  // điều hướng thumb (desktop – dọc, mobile – ngang)
  const slideThumbs = (direction: "prev" | "next", visibleCount: number) => {
    setThumbStartIndex((prev) => {
      if (direction === "prev") {
        const next = Math.max(0, prev - 1);
        return next;
      } else {
        const maxStart = Math.max(0, images.length - visibleCount);
        const next = Math.min(maxStart, prev + 1);
        return next;
      }
    });
  };

  const handleMainMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const xPct = Math.min(100, Math.max(0, x));
    const yPct = Math.min(100, Math.max(0, y));
    setZoomPos({ xPct, yPct });
  };

  const handleQuantityChange = (value: string) => {
    const num = parseInt(value, 10);
    if (Number.isNaN(num) || num <= 0) {
      setQuantity(1);
    } else {
      setQuantity(num);
    }
  };

  const visibleDesktopThumbs = images.slice(
    thumbStartIndex,
    thumbStartIndex + DESKTOP_VISIBLE
  );
  const visibleMobileThumbs = images.slice(
    thumbStartIndex,
    thumbStartIndex + MOBILE_VISIBLE
  );

  const desktopPrevDisabled = thumbStartIndex === 0;
  const desktopNextDisabled =
    thumbStartIndex + DESKTOP_VISIBLE >= images.length;
  const mobilePrevDisabled = thumbStartIndex === 0;
  const mobileNextDisabled =
    thumbStartIndex + MOBILE_VISIBLE >= images.length;

  const hasOldPrice = !!(product.oldPrice && product.oldPrice > product.price);

  // brand may be string or object (handle both)
  const brandName = product?.brand?.name;


  // sizes might be top-level array, or inside attributes (Kích cỡ)
  const availableSizes: string[] = useMemo(() => {
    if (!product) return [];

    // CASE 1: variants
    if (Array.isArray(product.variants)) {
      return [...new Set(
        product.variants
          .map((v: any) => v.size)
          .filter(Boolean)
      )];
    }

    // CASE 2: attributes.sizes
    if (Array.isArray(product.attributes?.sizes)) {
      return product.attributes.sizes;
    }

    // CASE 3: sizes trực tiếp
    if (Array.isArray(product.sizes)) {
      return product.sizes;
    }

    return [];
  }, [product]);


  // safe props for tabs: description and specs
  const descriptionHtml = product.description || "";
  const specsHtml = product.specifications
    ? `<pre>${JSON.stringify(product.specifications, null, 2)}</pre>`
    : "";


  // can add validation
  const canAddDetail = !(availableSizes && availableSizes.length > 0 && !selectedSize) && quantity > 0;

  const handleAddDetail = () => {
    if (!canAddDetail) return;
    addToCart({
      productId: product.id,
      name: product.name,
      sku: product.sku,
      image: images[0] || (product as any).imageUrl || "",
      price: product.price,
      oldPrice: product.oldPrice,
      qty: quantity,
      attributes: selectedSize ? { size: selectedSize } : {},
    });
    navigate("/giohang");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* breadcrumb đơn giản */}
      <div className="text-xs text-gray-500 mb-6">
        <Link to="/" className="hover:underline">
          Trang chủ
        </Link>{" "}
        /{" "}
        <span className="text-gray-600">{brandName ? brandName : "Sản phẩm"}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* ========== LEFT: GALLERY ========== */}
        <div>
          {/* Desktop layout: thumb trái – main phải – zoom */}
          <div className="hidden md:flex gap-4">
            {/* thumbs vertical */}
            <div className="flex flex-col items-center">
              <button
                type="button"
                disabled={desktopPrevDisabled}
                onClick={() => slideThumbs("prev", DESKTOP_VISIBLE)}
                className={`w-8 h-8 flex items-center justify-center mb-2 border rounded-full ${desktopPrevDisabled
                  ? "opacity-40 cursor-default"
                  : "cursor-pointer hover:bg-gray-100"
                  }`}
              >
                <BsChevronUp />
              </button>

              <div className="flex flex-col gap-2">
                {visibleDesktopThumbs.map((img, idx) => {
                  const realIndex = thumbStartIndex + idx;
                  const isActive = realIndex === currentIndex;
                  return (
                    <button
                      key={img + realIndex}
                      type="button"
                      onClick={() => handleThumbClick(realIndex)}
                      className={`w-20 h-24 border rounded overflow-hidden bg-white flex items-center justify-center ${isActive ? "border-orange-500" : "border-gray-200"
                        } hover:border-orange-500 cursor-pointer`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} ${realIndex + 1}`}
                        className="max-h-full object-contain"
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={desktopNextDisabled}
                onClick={() => slideThumbs("next", DESKTOP_VISIBLE)}
                className={`w-8 h-8 flex items-center justify-center mt-2 border rounded-full ${desktopNextDisabled
                  ? "opacity-40 cursor-default"
                  : "cursor-pointer hover:bg-gray-100"
                  }`}
              >
                <BsChevronDown />
              </button>
            </div>

            {/* main image + zoom */}
            <div className="relative flex-1 flex gap-4">
              <div
                className="relative w-full h-[420px] border rounded-lg overflow-hidden bg-white cursor-zoom-in"
                onMouseEnter={() => setIsZooming(true)}
                onMouseLeave={() => setIsZooming(false)}
                onMouseMove={handleMainMouseMove}
              >
                <img
                  src={images[currentIndex]}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />

                {/* overlay khung zoom nhỏ */}
                {isZooming && (
                  <div
                    className="pointer-events-none absolute border-2 border-purple-500 bg-black/10"
                    style={{
                      width: "140px",
                      height: "140px",
                      top: `calc(${zoomPos.yPct}% - 70px)`,
                      left: `calc(${zoomPos.xPct}% - 70px)`,
                    }}
                  />
                )}
              </div>

              {/* khung zoom to bên phải */}
              {isZooming && (
                <div className="hidden lg:block w-64 h-64 border rounded-lg overflow-hidden bg-white">
                  <div
                    className="w-full h-full"
                    style={{
                      backgroundImage: `url(${images[currentIndex]})`,
                      backgroundRepeat: "no-repeat",
                      backgroundSize: "200% 200%",
                      backgroundPosition: `${zoomPos.xPct}% ${zoomPos.yPct}%`,
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Mobile layout: main trên – thumbs dưới ngang */}
          <div className="md:hidden">
            <div className="w-full h-80 border rounded-lg overflow-hidden bg-white mb-4">
              <img
                src={images[currentIndex]}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={mobilePrevDisabled}
                onClick={() => slideThumbs("prev", MOBILE_VISIBLE)}
                className={`w-8 h-8 flex items-center justify-center border rounded-full ${mobilePrevDisabled
                  ? "opacity-40 cursor-default"
                  : "cursor-pointer hover:bg-gray-100"
                  }`}
              >
                <BsChevronLeft />
              </button>

              <div className="flex gap-2">
                {visibleMobileThumbs.map((img, idx) => {
                  const realIndex = thumbStartIndex + idx;
                  const isActive = realIndex === currentIndex;
                  return (
                    <button
                      key={img + realIndex}
                      type="button"
                      onClick={() => handleThumbClick(realIndex)}
                      className={`w-20 h-24 border rounded overflow-hidden bg-white flex items-center justify-center ${isActive ? "border-orange-500" : "border-gray-200"
                        } hover:border-orange-500 cursor-pointer`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} ${realIndex + 1}`}
                        className="max-h-full object-contain"
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={mobileNextDisabled}
                onClick={() => slideThumbs("next", MOBILE_VISIBLE)}
                className={`w-8 h-8 flex items-center justify-center border rounded-full ${mobileNextDisabled
                  ? "opacity-40 cursor-default"
                  : "cursor-pointer hover:bg-gray-100"
                  }`}
              >
                <BsChevronRight />
              </button>
            </div>
          </div>
        </div>

        {/* ========== RIGHT: PRODUCT INFORMATION ========== */}
        <div>
          {/* tên sp */}
          <h1 className="text-xl md:text-2xl font-semibold mb-3">
            {product.name}
          </h1>

          {/* brand + sku */}
          <div className="text-sm text-gray-600 mb-4 flex flex-wrap items-center gap-2">
            {brandName && <span>Thương hiệu: {brandName}</span>}
            {brandName && product.sku && <span className="mx-2">|</span>}
            {product.sku && <span>Mã SP: {product.sku}</span>}
          </div>

          {/* giá */}
          <div className="border-t border-b py-3 mb-4 flex items-center flex-wrap">
            <span className="text-sm mr-2">Giá:</span>

            {hasOldPrice && (
              <span className="relative text-sm text-gray-400 mr-3 leading-none">
                {product.oldPrice!.toLocaleString("vi-VN")} VND
                <span
                  className="
                    absolute
                    left-0
                    right-0
                    top-[55%]
                    h-[0.5px]
                    bg-gray-400
                    opacity-20
                  "
                />
              </span>
            )}


            <span className="text-lg md:text-xl font-semibold text-purple-700">
              {product.price.toLocaleString("vi-VN")} VND
            </span>
          </div>
          {/* chọn size */}
          {availableSizes && availableSizes.length > 0 && (
            <div className="mb-6">
              <div className="text-sm mb-2">Chọn size:</div>
              <div className="flex flex-wrap gap-2">
                {availableSizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() =>
                        setSelectedSize((prev) => (prev === size ? null : size))
                      }
                      className={`px-3 py-1 text-sm border rounded-md min-w-[44px] text-center ${active
                        ? "border-orange-500"
                        : "border-gray-300 hover:border-orange-500"
                        } cursor-pointer`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Số lượng + button – Desktop layout */}
          <div className="hidden md:flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="text-sm">Số lượng:</span>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => handleQuantityChange(e.target.value)}
                className="w-20 border rounded-full px-3 py-1 text-center text-sm outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleAddDetail}
              disabled={!canAddDetail}
              title={!canAddDetail ? "Vui lòng chọn size" : "Thêm vào giỏ hàng"}
              className={`px-8 py-2 rounded-full text-white text-sm font-semibold ${canAddDetail
                ? "bg-purple-600 hover:bg-purple-700 cursor-pointer"
                : "bg-gray-300 cursor-not-allowed"
                }`}
            >
              THÊM VÀO GIỎ HÀNG
            </button>

            <button
              type="button"
              className="w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer hover:bg-purple-50"
              title="Thêm vào wishlist"
            >
              <FiHeart />
            </button>
          </div>

          {/* Số lượng + button – Mobile layout */}
          <div className="md:hidden mb-6">
            <div className="mb-3">
              <span className="text-sm block mb-1">Số lượng:</span>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => handleQuantityChange(e.target.value)}
                className="w-full border rounded-full px-3 py-2 text-center text-sm outline-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleAddDetail}
                disabled={!canAddDetail}
                className="flex-1 px-4 py-3 rounded-full bg-purple-600 text-white text-sm font-semibold cursor-pointer hover:bg-purple-700 transition-colors"
              >
                THÊM VÀO GIỎ HÀNG
              </button>
              <button
                type="button"
                className="w-11 h-11 rounded-full border flex items-center justify-center cursor-pointer hover:bg-purple-50"
              >
                <FiHeart />
              </button>
            </div>
          </div>

          {/* line đen phân cách */}
          <hr className="border-black mb-4" />

          {/* Đặc điểm nổi bật */}
          <div>
            <h3 className="text-sm font-semibold text-red-600 mb-2">
              ĐẶC ĐIỂM NỔI BẬT
            </h3>
            {product.highlights?.length > 0 && (
              <ul className="list-disc list-inside text-sm space-y-1">
                {product.highlights.map((h: string, idx: number) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            )}

          </div>
        </div>
      </div>

      {/* Tabs component - truyền giá trị an toàn */}
      <ProductDetailTabs description={descriptionHtml} specs={specsHtml} />
      {product?.category?.slug && (
        <ProductCarouselSection
          title="SẢN PHẨM LIÊN QUAN"
          fetcher={() =>
            getRelatedProducts(product.category.slug, product.id)
          }
        />
      )}

    </div>
  );
}
