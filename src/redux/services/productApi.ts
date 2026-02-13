import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from 'js-cookie'

export interface Product {

    _id: string;
    name: string;
    price: number;
    description: string;
    order: number;
    image?: string;
}
export interface Pagination {
    page: number,
    limit: number,
    totalPages: number,
    total: number
}
export interface Products {
    products: Product[],
    pagination: Pagination

}
export const productApi = createApi({
    reducerPath: "productApi",
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API_URL,
        credentials: 'include',
        prepareHeaders: (headers) => {
            const token = Cookies.get("token");
            if (token) {
                headers.set("Authorization", `Bearer ${token}`);
            }
            return headers;
        },
    }),
    tagTypes: ["Wishlist"],
      keepUnusedDataFor: 0,
    endpoints: (builder) => ({
getProducts: builder.query< Products,{ section?: string; query?: string; category?: string; page?: number; limit?: number }>({
  query: ({ section, query, category, page = 1, limit = 12 }) => ({
    url: "/products/all",
    method: "GET",
    params: { section, query, category, page, limit },
  }),

  serializeQueryArgs: ({ queryArgs }) => {
    return {
      section: queryArgs.section,
      query: queryArgs.query,
      category: queryArgs.category,
      limit: queryArgs.limit,
    };
  },

  merge: (currentCache, newItems) => {
    const existingIds = new Set(currentCache.products.map(p => p._id));

    const filtered = newItems.products.filter(
      p => !existingIds.has(p._id)
    );

    currentCache.products.push(...filtered);
    currentCache.pagination = newItems.pagination;
  },

  forceRefetch({ currentArg, previousArg }) {
    return currentArg?.page !== previousArg?.page;
  },
}),

        getWishlist: builder.query<Product[], void>({
            query: () => `/products/wishlist/all`,
            providesTags: ['Wishlist'],
        }),
        toggleWishlist: builder.mutation<void, { productId: string }>({
            query: ({ productId }) => ({
                url: "/products/wishlist/toggle",
                method: "POST",
                body: { productId },
            }),
            invalidatesTags: ['Wishlist'],
        }),

        syncWishlist: builder.mutation<Product[], { productId: string }[]>({
            query: (productIds) => ({
                url: "/products/sync-wishlist",
                method: "POST",
                body: productIds,
            }),
            invalidatesTags: ['Wishlist'],
        }),
        getDetails: builder.query<Product, { id: string }>({
            query: ({ id }) => `/products/details/${id}`,
        }),
    }),
});


export const { useGetProductsQuery, useGetWishlistQuery, useToggleWishlistMutation, useSyncWishlistMutation, useGetDetailsQuery } = productApi;