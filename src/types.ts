export interface HotelResult {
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