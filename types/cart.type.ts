export type CartProduct = {
  id: string;
  title_en: string;
  title_ar: string;
  thumbnail: string;
  stock?: number;
  price: number;
  quantity: number;
  subtotal: number;
};
