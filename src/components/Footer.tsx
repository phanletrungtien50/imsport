import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import imgBoCongThuong from "../assets/bocongthuong.png";


export default function Footer() {
  return (
    <footer className="bg-[#8a8a8a] text-white mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* GIỚI THIỆU */}
          <div>
            <h3 className="font-semibold uppercase mb-4 text-sm">
              Giới thiệu
            </h3>
            <p className="text-sm leading-relaxed mb-4">
              IMSports chuyên giày dép, quần áo và phụ kiện chạy bộ/chạy địa hình
              chính hãng đến từ các thương hiệu hàng đầu thế giới. Chúng tôi luôn
              có sẵn những dòng sản phẩm mới nhất, tối ưu và hiệu suất cao dành
              cho runners.
            </p>

            <div className="flex items-center gap-3">
              {[FaTwitter, FaFacebookF, FaInstagram, FaYoutube].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-[#777] transition"
                  >
                    <Icon />
                  </a>
                )
              )}
            </div>

            {/* Bộ Công Thương (nếu có ảnh) */}
            <img
              src={imgBoCongThuong}
              alt="Đã thông báo Bộ Công Thương"
              className="mt-6 w-36"
            />
          </div>

          {/* ĐỊA CHỈ STORE */}
          <div>
            <h3 className="font-semibold uppercase mb-4 text-sm">
              Địa chỉ store
            </h3>

            <p className="font-semibold text-sm mb-2">HÀ NỘI</p>

            <p className="text-sm mb-3">
              - Số 58A Ngõ 92, Thanh Nhàn, Hai Bà Trưng <br />
              Hotline/Zalo: 0846 33 5858
            </p>

            <p className="text-sm">
              - 0105, Tòa Luxury Park Views, Trương Công Giai, Cầu Giấy <br />
              Hotline/Zalo Tư vấn: 0879 33 5858
            </p>
          </div>

          {/* HƯỚNG DẪN */}
          <div>
            <h3 className="font-semibold uppercase mb-4 text-sm">
              Hướng dẫn
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                "Sản phẩm",
                "Bản đồ",
                "Chính sách thanh toán",
                "Chính sách vận chuyển",
                "Chính sách đổi trả hàng",
                "Chính sách bảo hành",
                "Chính sách bảo mật",
              ].map((t) => (
                <li key={t}>
                  <Link to="/" className="hover:underline">
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* THEO DÕI CHÚNG TÔI – FACEBOOK REAL */}
          <div>
            <h3 className="font-semibold uppercase mb-4 text-sm">
              Theo dõi chúng tôi
            </h3>

            {/* FACEBOOK PAGE PLUGIN */}
            <div className="bg-white p-1 mb-4">
              <iframe
                src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fimsports.vn&tabs=timeline&width=300&height=180&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true"
                width="100%"
                height="180"
                style={{ border: "none", overflow: "hidden" }}
                scrolling="no"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>

            <p className="text-sm mb-2">Nhập email của bạn</p>
            <div className="flex items-center gap-2 border-b border-white pb-1 mb-4">
              <input
                type="email"
                placeholder="Email của bạn"
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-gray-200"
              />
              <button className="text-lg cursor-pointer">✈</button>
            </div>

            <p className="text-xs leading-relaxed">
              Đăng ký để nhận chương trình ưu đãi! <br />
              Website được sở hữu bởi Công ty TNHH Thể Thao Thung Lũng Mặt Trời.{" "}
              <br />
              CSKH: sales@imsports.vn
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
