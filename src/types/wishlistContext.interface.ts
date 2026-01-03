/* =========================
   Wishlist Product
========================= */
export interface IWishlistProduct {
  _id: string;
  title: string;
  imageCover: string;
  price?: number; // اختياري حسب الـ API
}

/* =========================
   Wishlist API Response
========================= */
export interface IWishlistResponse {
  status: "success" | "error";
  data: IWishlistProduct[];
}

/* =========================
   Wishlist Context Interface
========================= */
export interface IWishlistContext {
  wishlistProducts: IWishlistProduct[];
  loading: boolean;
  DeleteId: string;
  AddId: string;

  getWishList?: () => Promise<void>;
  addWishList: (id: string) => Promise<void>;
  DeleteProduct: (id: string) => Promise<void>;
}
