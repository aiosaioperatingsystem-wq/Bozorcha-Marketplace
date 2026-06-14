import { Product, Category } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'all',
    name: "Barchasi",
    iconName: 'LayoutGrid',
    color: 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400'
  },
  {
    id: 'electronics',
    name: "Elektronika",
    iconName: 'Smartphone',
    color: 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400'
  },
  {
    id: 'clothing_shoes',
    name: "Kiyim va Poyabzallar",
    iconName: 'Shirt',
    color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400'
  },
  {
    id: 'home_decor',
    name: "Uy va Oshxona",
    iconName: 'Home',
    color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400'
  },
  {
    id: 'accessories',
    name: "Aksessuarlar",
    iconName: 'Watch',
    color: 'bg-purple-50 text-purple-600 dark:bg-purple-950/20 dark:text-purple-400'
  },
  {
    id: 'books',
    name: "Kitoblar",
    iconName: 'BookOpen',
    color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/20 dark:text-indigo-400'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'iPhone 15 Pro Max 256GB',
    description: 'Eng ilg‘or A17 Pro chipiga ega, titan korpusli va 5x optik yaqinlashtiruvchi kameraga ega premium smartfon. Mukammal tezkorlik va quvvat.',
    price: 16500000,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600&auto=format&fit=crop',
    categoryId: 'electronics',
    rating: 4.9,
    salesCount: 142,
    isFeatured: true
  },
  {
    id: 'prod-2',
    name: 'AirPods Max Space Gray',
    description: 'Sizni musiqa olamiga butunlay g‘arq qiluvchi premium darajadagi simsiz quloqchin. Kuchli shovqin so‘ndirish (ANC) xususiyati va moslashuvchan audio tizimi.',
    price: 7200000,
    image: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?q=80&w=600&auto=format&fit=crop',
    categoryId: 'electronics',
    rating: 4.8,
    salesCount: 64,
    isFeatured: true
  },
  {
    id: 'prod-3',
    name: 'Apple Watch Ultra 2 Alpine Loop',
    description: 'Ekstremal sport va sayohatlar uchun maxsus yaratilgan ultra-bardoshli aqlli soat. Titan korpusi, o‘ta yorqin displey va 36 soatgacha yetadigan batareya quvvati.',
    price: 9800000,
    image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?q=80&w=600&auto=format&fit=crop',
    categoryId: 'accessories',
    rating: 4.7,
    salesCount: 38,
    isFeatured: false
  },
  {
    id: 'prod-4',
    name: 'Nike Air Jordan 1 Retro Red-White',
    description: 'Afsonaviy Jordan oilasining o‘ziga xos qizil-oq dizayndagi krossovkalari. Haqiqiy teridan tikilgan, maksimal qulaylik beruvchi taglik va har qanday kiyimga mos uslub.',
    price: 2100000,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=600&auto=format&fit=crop',
    categoryId: 'clothing_shoes',
    rating: 4.9,
    salesCount: 220,
    isFeatured: true
  },
  {
    id: 'prod-5',
    name: 'Ergonomik Premium Kreslo',
    description: 'Uzoq vaqt davomida kompyuterda ishlaydiganlar uchun mo‘ljallangan premium ofis kreslosi. Belni mukammal tutib turuvchi lumbar qo‘llab-quvvatlash va havo o‘tkazuvchi setka mato.',
    price: 3400000,
    image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?q=80&w=600&auto=format&fit=crop',
    categoryId: 'home_decor',
    rating: 4.6,
    salesCount: 45,
    isFeatured: false
  },
  {
    id: 'prod-6',
    name: 'DeLonghi Eletta Cappuccino Coffee Maker',
    description: 'Uyingizda haqiqiy italyancha qahva tayyorlash uchun avtomatlashtirilgan kofe mashinasi. Bir tegish bilan o‘ta mayin kapuchino yoki espressodan bahramand bo‘ling.',
    price: 11500000,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop',
    categoryId: 'home_decor',
    rating: 4.8,
    salesCount: 29,
    isFeatured: true
  },
  {
    id: 'prod-7',
    name: 'Said Ahmad - "Ufq" trilogiyasi',
    description: 'O‘zbek adabiyotining durdonalaridan biri bo‘lgan tarixiy roman. Urush va urushdan keyingi yillardagi o‘zbek xalqining jasorati, mehnatsevarligi va haqiqiy muhabbati qalamga olingan.',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop',
    categoryId: 'books',
    rating: 5.0,
    salesCount: 512,
    isFeatured: true
  },
  {
    id: 'prod-8',
    name: 'Cal Newport - "Diqqat (Deep Work)"',
    description: 'Chalg‘ituvchi zamonaviy dunyoda mukammal natijaga qanday erishish mumkinligi haqida amaliy qo‘llanma. Shaxsiy samaradorlik rejasini tuzishda yordam beradi.',
    price: 75000,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600&auto=format&fit=crop',
    categoryId: 'books',
    rating: 4.7,
    salesCount: 318,
    isFeatured: false
  },
  {
    id: 'prod-9',
    name: 'Ray-Ban Clubmaster Classic Mux',
    description: 'Klassik uslub va zamonaviy ko‘rinishni birlashtirgan quyoshdan himoyalovchi ko‘zoynak. UV400 darajadagi ko‘zni ko‘rish salomatligini himoyalovchi ultra linzalar.',
    price: 1500000,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600&auto=format&fit=crop',
    categoryId: 'accessories',
    rating: 4.5,
    salesCount: 92,
    isFeatured: false
  }
];
