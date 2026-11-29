export interface ProductDetails {
    productId: number;
    productName: string;
    productPrice: number;
    productDescription: string | null;

    categoryId: number;
    productCategoryName: string | null;

    productImages: string[];
}