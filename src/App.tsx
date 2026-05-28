import React, { useState } from 'react';

// تعريف هيكل بيانات الفندق مباشرة لتجنب مشاكل الـ Import والـ Cache
interface HotelResult {
  id: string;
  source: 'Booking' | 'Agoda' | 'Expedia' | 'Trip' | 'Hotels' | 'Airbnb';
  name: string;
  roomType: string;
  price: number;
  currency: string;
  rating: number;
  imageUrl: string;
  bookingUrl: string;
}

function App() {
  // حالات المدخلات (Form States)
  const [searchParams, setSearchParams] = useState({
    city: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  });

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<HotelResult[]>([]);

  // تحديث البيانات عند الكتابة في الفورم
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
  };

  // دالة إرسال البحث (تحديث محاكي مؤقتاً)
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // محاكاة لطلب البيانات من السيرفر (تستغرق ثانية ونصف)
    setTimeout(() => {
      const mockData: HotelResult[] = [
        {
          id: '1',
          source: 'Booking',
          name: 'فندق هيلتون رمسيس',
          roomType: 'غرفة ديلوكس مطلة على النيل',
          price: 135,
          currency: 'USD',
          rating: 4.6,
          imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&auto=format&fit=crop&q=60',
          bookingUrl: 'https://booking.com'
        },
        {
          id: '2',
          source: 'Agoda',
          name: 'فندق هيلتون رمسيس',
          roomType: 'غرفة ديلوكس مزدوجة',
          price: 128,
          currency: 'USD',
          rating: 4.4,
          imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&auto=format&fit=crop&q=60',
          bookingUrl: 'https://agoda.com'
        },
        {
          id: '3',
          source: 'Expedia',
          name: 'فندق هيلتون رمسيس',
          roomType: 'غرفة قياسية',
          price: 142,
          currency: 'USD',
          rating: 4.5,
          imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&auto=format&fit=crop&q=60',
          bookingUrl: 'https://expedia.com'
        },
        {
          id: '4',
          source: 'Airbnb',
          name: 'شقة فاخرة في وسط البلد',
          roomType: 'منزل كامل - 2 غرفة نوم',
          price: 90,
          currency: 'USD',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&auto=format&fit=crop&q=60',
          bookingUrl: 'https://airbnb.com'
        }
      ];

      // ترتيب النتائج تلقائياً من الأقل سعراً للأعلى سعراً
      const sorted = mockData.sort((a, b) => a.price - b.price);
      setResults(sorted);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans" dir="rtl">
      {/* الهيدر وفورمة البحث */}
      <header className="bg-gradient-to-r align-middle from-blue-900 to-indigo-800 text-white py-12 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-tight">
            مقارن أسعار الغرف والفنادق الذكي
          </h1>
          <p className="text-blue-200 mb-8 text-sm md:text-base">
            ابحث في Booking, Agoda, Expedia, Airbnb في نفس اللحظة
          </p>

          <form onSubmit={handleSearch} className="bg-white p-4 rounded-xl shadow-xl flex flex-wrap gap-3 justify-center items-center text-slate-700">
            <input
              type="text"
              name="city"
              placeholder="أين تريد الإقامة؟ (مثال: القاهرة)"
              required
              onChange={handleChange}
              className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
            />
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="date"
                name="checkIn"
                required
                onChange={handleChange}
                className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              />
              <input
                type="date"
                name="checkOut"
                required
                onChange={handleChange}
                className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              />
            </div>
            <input
              type="number"
              name="guests"
              min="1"
              placeholder="الأفراد"
              defaultValue="1"
              onChange={handleChange}
              className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-20"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-lg transition-all w-full sm:w-auto disabled:bg-slate-400"
            >
              {loading ? 'Filteration Is Pending...' : 'Start Compairing'}
            </button>
          </form>
        </div>
      </header>

      {/* Deals */}

      <main className="max-w-6xl mx-auto px-4 py-10">
        
      {/* Loading Circle*/}

        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mb-4"></div>
            <p className="text-lg font-medium text-slate-600 animate-pulse">
              🚀 Pending ...
            </p>
          </div>
        )}

        {/*Hotels Cards After Searching*/}

        {!loading && results.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((hotel) => (
              <div key={hotel.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-100 flex flex-col justify-between hover:shadow-xl transition-all duration-300">
                <div className="relative">
                  <img src={hotel.imageUrl} alt={hotel.name} className="w-full h-48 object-cover" />
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {hotel.source}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-slate-900/80 text-yellow-400 text-xs font-bold px-2 py-1 rounded backdrop-blur-sm">
                    ⭐ {hotel.rating}
                  </span>
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{hotel.name}</h3>
                    <p className="text-slate-500 text-sm mb-4">{hotel.roomType}</p>
                  </div>

                  <div className="border-t border-slate-100 pt-4 flex justify-between items-center">
                    <div>
                      <span className="text-sm text-slate-400 block">Minimum Price</span>
                      <span className="text-2xl font-extrabold text-emerald-600">${hotel.price}</span>
                      <span className="text-xs text-slate-400"> /Day</span>
                    </div>
                    <a
                      href={hotel.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition-all shadow"
                    >
                      Show On{hotel.source}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && results.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            <p className="text-lg">Enter Checkin & Checkout Date To Start Copairing</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;