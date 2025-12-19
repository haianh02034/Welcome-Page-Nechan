import { useState, useEffect } from 'react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { CountdownTimer } from './components/CountdownTimer';
import { FeatureCard } from './components/FeatureCard';
import { NewsletterForm } from './components/NewsletterForm';
import { MapPin, Coffee, UtensilsCrossed, Smartphone, Sparkles, Store, Clock, Gift } from 'lucide-react';

export default function App() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: Store,
      title: 'Đang Phục Vụ Tại Quầy',
      description: 'Ghé ngay Nechan để thưởng thức! Chúng tôi đang mở cửa và sẵn sàng phục vụ bạn'
    },
    {
      icon: Smartphone,
      title: 'App Đặt Món Sắp Ra Mắt',
      description: 'Đặt món online tiện lợi từ xa, nhận tại quán hoặc giao tận nơi - ra mắt 1/1/2026'
    },
    {
      icon: Gift,
      title: 'Ưu Đãi Đặc Biệt',
      description: 'Giảm 30% cho đơn đầu tiên khi đặt qua app! Đăng ký ngay để không bỏ lỡ'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1606732224404-9cb2126fe074?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwY29mZmVlJTIwZm9vZHxlbnwxfHx8fDE3NjYxNjY0ODR8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Nechan Cafe Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        </div>

        {/* Content */}
        <div className={`relative z-10 text-center px-4 max-w-5xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Logo/Brand Name */}
          <div className="mb-8 flex items-center justify-center gap-3">
            <Sparkles className="w-10 h-10 text-amber-400 animate-pulse" />
            <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight">
              NECHAN
            </h1>
            <Sparkles className="w-10 h-10 text-amber-400 animate-pulse" />
          </div>

          <div className="inline-block bg-green-500 text-white px-6 py-2 rounded-full mb-4 animate-pulse">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              ĐANG MỞ CỬA - GHÉ NGAY!
            </span>
          </div>

          <p className="text-xl md:text-3xl text-amber-100 mb-2">
            Không Gian Ẩm Thực & Cà Phê Hiện Đại
          </p>
          
          <p className="text-lg text-white/80 mb-6">
            🎉 Web App Đặt Món Online Sắp Ra Mắt
          </p>

          <div className="flex items-center justify-center gap-2 text-white/90 mb-12">
            <MapPin className="w-5 h-5 text-amber-400" />
            <p className="text-lg">
              Chợ Hòa Lạc, Đ. Hòa Lạc, Thạch Hoà, Thạch Thất, Hà Nội
            </p>
          </div>

          {/* Countdown */}
          <CountdownTimer targetDate="2026-01-01T00:00:00" />

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
            <button 
              onClick={() => document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center gap-2"
            >
              <Store className="w-5 h-5" />
              <span>Ghé Quán Ngay</span>
            </button>
            <button 
              onClick={() => document.getElementById('newsletter-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white/30 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              <span>Đăng Ký Nhận Ưu Đãi App</span>
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-3 bg-white/50 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Announcement Banner */}
      <section className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8" />
              <div>
                <p className="font-bold">Giờ Mở Cửa</p>
                <p className="text-sm text-white/90">Thứ 2 - Chủ Nhật: 7:00 - 22:00</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Coffee className="w-8 h-8" />
              <div>
                <p className="font-bold">Đang Phục Vụ</p>
                <p className="text-sm text-white/90">Cà phê, đồ ăn & đồ uống đa dạng</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Smartphone className="w-8 h-8 animate-pulse" />
              <div>
                <p className="font-bold">App Đặt Món</p>
                <p className="text-sm text-white/90">Ra mắt 1/1/2026</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-4 text-amber-600">
            <Sparkles className="w-8 h-8 inline-block mb-2" />
          </h2>
          <h2 className="text-center mb-6">
            Nechan Đang Chờ Bạn
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            Quán đang hoạt động sôi nổi! Ghé ngay để trải nghiệm, và chờ đón tính năng đặt món online tiện lợi
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* What's Coming Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-amber-500 text-white px-6 py-2 rounded-full mb-4">
              Sắp Ra Mắt - 1/1/2026
            </div>
            <h2 className="mb-4">
              Web App Đặt Món Nechan
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Trải nghiệm hoàn toàn mới trong việc đặt món yêu thích từ Nechan - tiện lợi, nhanh chóng, ưu đãi hấp dẫn
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-4">Đặt Món Online</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Xem thực đơn đầy đủ với hình ảnh sống động</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Đặt món từ xa, nhận ngay tại quán</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Theo dõi đơn hàng real-time</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Tích điểm mỗi lần đặt món</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center mb-6">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-4">Ưu Đãi Đặc Biệt</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span><strong>Giảm 30%</strong> cho đơn hàng đầu tiên qua app</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Freeship cho đơn từ 100k trong bán kính 3km</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Voucher đặc biệt mỗi tuần</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Tặng 100 điểm cho người đăng ký sớm</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-8 text-white text-center">
            <h3 className="mb-4 text-white">
              🎁 Đăng Ký Sớm - Nhận Ngay Ưu Đãi
            </h3>
            <p className="mb-6 text-amber-50 max-w-2xl mx-auto">
              100 người đăng ký đầu tiên sẽ nhận voucher giảm 30% và 100 điểm tích lũy miễn phí khi app ra mắt!
            </p>
            <button 
              onClick={() => document.getElementById('newsletter-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-amber-600 px-8 py-4 rounded-full hover:bg-amber-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Đăng Ký Ngay
            </button>
          </div>
        </div>
      </section>

      {/* Current Menu Preview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-4">
            Thực Đơn Hiện Tại
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Đang phục vụ tại quán - Ghé ngay để thưởng thức!
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1606732224404-9cb2126fe074?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwY29mZmVlJTIwZm9vZHxlbnwxfHx8fDE3NjYxNjY0ODR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Vietnamese Coffee"
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div>
                  <p className="text-white mb-1">Cà Phê Đặc Biệt</p>
                  <p className="text-amber-300 text-sm">Từ 25.000đ</p>
                </div>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1625251641031-6e1f6b895d4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZHJpbmslMjBzZXJ2aW5nfGVufDF8fHx8MTc2NjE2NjQ4NHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Food & Drinks"
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div>
                  <p className="text-white mb-1">Món Ăn Ngon</p>
                  <p className="text-amber-300 text-sm">Từ 35.000đ</p>
                </div>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1648808694138-6706c5efc80a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYWZlJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY2MTQwNTAzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Cafe Interior"
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div>
                  <p className="text-white mb-1">Không Gian Đẹp</p>
                  <p className="text-amber-300 text-sm">Wifi miễn phí</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              💡 Sau ngày 1/1/2026, bạn có thể đặt tất cả món này qua app!
            </p>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section id="map-section" className="py-20 px-4 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-4">
            Ghé Quán Nechan Ngay Hôm Nay
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Chúng tôi đang mở cửa và sẵn sàng phục vụ bạn!
          </p>
          
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.6383744326917!2d105.52415807503199!3d21.04659698061255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31345b8c6ad41e91%3A0x5f3be43df95e6b8a!2zQ2jhu6MgSMOyYSBM4bqhYw!5e0!3m2!1svi!2s!4v1734630000000!5m2!1svi!2s"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Nechan Location Map"
            ></iframe>
          </div>
          
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start gap-4">
                <MapPin className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="mb-2 text-amber-900">Địa Chỉ</h3>
                  <p className="text-gray-700 mb-4">
                    Chợ Hòa Lạc, Đường Hòa Lạc, Thạch Hoà, Thạch Thất, Hà Nội
                  </p>
                  <a 
                    href="https://maps.google.com/?q=Chợ+Hòa+Lạc,+Đường+Hòa+Lạc,+Thạch+Hoà,+Thạch+Thất,+Hà+Nội"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 transition-colors"
                  >
                    <span>Chỉ đường trên Google Maps</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start gap-4">
                <Clock className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="mb-2 text-amber-900">Giờ Mở Cửa</h3>
                  <div className="space-y-2 text-gray-700">
                    <p className="flex justify-between">
                      <span>Thứ 2 - Thứ 6:</span>
                      <span className="font-semibold">7:00 - 22:00</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Thứ 7 - Chủ Nhật:</span>
                      <span className="font-semibold">7:00 - 23:00</span>
                    </p>
                    <p className="text-green-600 font-semibold mt-3">
                      🟢 Đang mở cửa
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="newsletter-section" className="py-20 px-4 bg-gradient-to-br from-amber-600 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Smartphone className="w-16 h-16 mx-auto mb-6 animate-bounce" />
          <h2 className="mb-4 text-white">
            Đăng Ký Nhận Thông Báo App Ra Mắt
          </h2>
          <p className="mb-8 text-amber-100">
            Là người đầu tiên trải nghiệm web app đặt món Nechan và nhận ưu đãi 30% cực hời!
          </p>
          
          <NewsletterForm />
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-4xl font-bold mb-2">100+</p>
              <p className="text-amber-100">Món Trong App</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">30%</p>
              <p className="text-amber-100">Giảm Đơn Đầu</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">3km</p>
              <p className="text-amber-100">Freeship</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">01/01</p>
              <p className="text-amber-100">Ra Mắt 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-6">
            <h3 className="text-3xl font-bold mb-2">NECHAN</h3>
            <p className="text-gray-400">Nơi Hương Vị Gặp Gỡ Niềm Đam Mê</p>
          </div>
          
          <div className="flex justify-center gap-6 mb-8">
            <a href="#" className="w-10 h-10 rounded-full bg-amber-500 hover:bg-amber-600 transition-colors flex items-center justify-center">
              <span className="sr-only">Facebook</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
              </svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-amber-500 hover:bg-amber-600 transition-colors flex items-center justify-center">
              <span className="sr-only">Instagram</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 2H8a6 6 0 00-6 6v8a6 6 0 006 6h8a6 6 0 006-6V8a6 6 0 00-6-6zm-4 13a3 3 0 110-6 3 3 0 010 6zm4.5-7.5a1 1 0 110-2 1 1 0 010 2z"></path>
              </svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-amber-500 hover:bg-amber-600 transition-colors flex items-center justify-center">
              <span className="sr-only">TikTok</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"></path>
              </svg>
            </a>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-500 text-sm mb-2">
              © 2024-2026 Nechan. Tất cả quyền được bảo lưu.
            </p>
            <p className="text-gray-600 text-sm">
              Quán đang hoạt động | Web App ra mắt 1/1/2026
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
