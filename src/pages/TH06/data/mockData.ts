export interface IDestination {
  id: string;
  name: string;
  description: string;
  image: string;
  type: 'beach' | 'mountain' | 'city';
  priceLevel: '$' | '$$' | '$$$';
  rating: number;
  visitTime: number; // hours
  cost: {
    food: number;
    accommodation: number;
    travel: number;
  };
}

export interface IItineraryDay {
  date: string; // ISO format or string representing date
  destinations: string[];
}

export interface IItinerary {
  id: string;
  title: string;
  totalBudget: number; // VND
  days: IItineraryDay[];
}

export const initialDestinations: IDestination[] = [
  {
    id: '1',
    name: 'Phú Quốc',
    description: 'Hòn đảo ngọc với những bãi biển cát trắng mịn và nước biển trong xanh.',
    image: 'https://placehold.co/800x400/2196f3/ffffff?text=Phu+Quoc',
    type: 'beach',
    priceLevel: '$$$',
    rating: 4.8,
    visitTime: 48,
    cost: {
      food: 1000000,
      accommodation: 1500000,
      travel: 500000,
    },
  },
  {
    id: '2',
    name: 'Đà Lạt',
    description: 'Thành phố ngàn hoa với khí hậu se lạnh quanh năm, không gian lãng mạn.',
    image: 'https://placehold.co/800x400/4caf50/ffffff?text=Da+Lat',
    type: 'mountain',
    priceLevel: '$$',
    rating: 4.6,
    visitTime: 72,
    cost: {
      food: 800000,
      accommodation: 800000,
      travel: 300000,
    },
  },
  {
    id: '3',
    name: 'Hà Nội',
    description: 'Thủ đô ngàn năm văn hiến, phảng phất nét cổ kính và ẩm thực độc đáo.',
    image: 'https://placehold.co/800x400/ff9800/ffffff?text=Ha+Noi',
    type: 'city',
    priceLevel: '$$',
    rating: 4.5,
    visitTime: 48,
    cost: {
      food: 600000,
      accommodation: 700000,
      travel: 200000,
    },
  },
  {
    id: '4',
    name: 'Sa Pa',
    description: 'Thị trấn trong sương với những thửa ruộng bậc thang tuyệt đẹp.',
    image: 'https://placehold.co/800x400/4caf50/ffffff?text=Sa+Pa',
    type: 'mountain',
    priceLevel: '$$',
    rating: 4.7,
    visitTime: 48,
    cost: {
      food: 700000,
      accommodation: 900000,
      travel: 400000,
    },
  },
  {
    id: '5',
    name: 'Đà Nẵng',
    description: 'Thành phố đáng sống nhất Việt Nam với những cây cầu độc đáo và bãi biển đẹp.',
    image: 'https://placehold.co/800x400/00bcd4/ffffff?text=Da+Nang',
    type: 'city',
    priceLevel: '$$',
    rating: 4.9,
    visitTime: 72,
    cost: {
      food: 700000,
      accommodation: 800000,
      travel: 300000,
    },
  },
  {
    id: '6',
    name: 'Nha Trang',
    description: 'Thiên đường biển xanh trải dài với nhiều hoạt động vui chơi giải trí dưới nước.',
    image: 'https://placehold.co/800x400/2196f3/ffffff?text=Nha+Trang',
    type: 'beach',
    priceLevel: '$$',
    rating: 4.6,
    visitTime: 48,
    cost: {
      food: 900000,
      accommodation: 1000000,
      travel: 400000,
    },
  }
];

export const initialItinerary: IItinerary = {
  id: 'schedule_1',
  title: 'Chuyến đi mùa hè',
  totalBudget: 15000000, // 15 million VND budget overall
  days: [
    {
      date: '2026-04-10',
      destinations: ['1']
    },
    {
      date: '2026-04-11',
      destinations: ['6']
    }
  ]
};
