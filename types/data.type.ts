export type DummyProduct = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  reviews: {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
  }[];
  category: string;
  thumbnail: string;
  images: string[];
  stock: number;
};

export type DummyCategory = {
  slug: string;
  name: string;
  url: string;
};

export type FetchResponse<T> =
  | {
      error: true;
      message?: string;
    }
  | {
      error: false;
      data: T;
      message?: string;
    };
