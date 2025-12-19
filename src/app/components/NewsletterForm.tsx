import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission (frontend only)
    if (email || phone) {
      setIsSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setPhone('');
        setIsSubmitted(false);
      }, 5000);
    }
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto bg-white/20 backdrop-blur-sm rounded-2xl p-8 border border-white/30">
        <div className="flex items-center justify-center gap-3 text-white">
          <CheckCircle className="w-8 h-8" />
          <div className="text-left">
            <p className="font-bold">Đăng Ký Thành Công!</p>
            <p className="text-amber-100 text-sm">
              Chúng tôi sẽ thông báo cho bạn khi app ra mắt vào 1/1/2026 🎉
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1">
            <label htmlFor="email" className="sr-only">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-amber-300" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email của bạn"
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>
          
          <div className="flex-1">
            <label htmlFor="phone" className="sr-only">Số điện thoại</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Số điện thoại (tùy chọn)"
              className="w-full px-4 py-4 rounded-xl bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full py-4 bg-white hover:bg-amber-50 text-amber-600 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!email && !phone}
        >
          Nhận Ưu Đãi 30% Ngay
        </button>
      </div>
      
      <p className="text-amber-100 text-sm mt-4">
        * Chỉ áp dụng cho 100 khách hàng đầu tiên đăng ký
      </p>
    </form>
  );
}