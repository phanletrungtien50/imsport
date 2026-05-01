import Banner from "../components/Banner";
import BrandBanner from "../components/BrandBanner";
import ProductCarouselSection from "../components/ProductCarouselSection";
import PolicyBar from "../components/PolicyBar";
import { getNewProducts, getSaleProducts } from "../api/product.api";
import { CollectionsSection } from "../components/CollectionsSection";
import BackToTopButton from "../components/BackToTopButton";

export default function HomePage() {
  return (
    <>
      <Banner />
      <BrandBanner />

      <ProductCarouselSection
        title="SẢN PHẨM MỚI"
        fetcher={getNewProducts}
      />

      <ProductCarouselSection
        title="SẢN PHẨM SALE OFF"
        fetcher={getSaleProducts}
      />

      <CollectionsSection />

      {/* US010 – Thông báo chính sách */}
      <PolicyBar />

      {/* ✅ Button về đầu trang */}
      <BackToTopButton />
    </>
  );
}
