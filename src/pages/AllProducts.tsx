import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/products/ProductCard";
import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import Breadcrumb from "../components/common/Breadcrumb";
import { SkeletonCard } from "../components/common/SkeletonCard";
import type { Product } from "../redux/services/adminApi";

interface Pagination {
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

interface ProductsResponse {
  products: Product[];
  pagination: Pagination;
}

const AllProducts = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const search = searchParams.get("search") || "";

  const [page, setPage] = useState(1);
  const [allProduct, setAllProduct] = useState<Product[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams({
        query: search,
        page: page.toString(),
        limit: "10",
      });

      if (category) {
        params.append("category", category);
      }

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/products/all?${params.toString()}`,
        {
          credentials: "include",
        }
      );

      const data: ProductsResponse = await res.json();

      setAllProduct((prev) => {
        const existingIds = new Set(prev.map((p) => p._id));
        const filtered = data.products.filter(
          (p) => !existingIds.has(p._id)
        );

        return [...prev, ...filtered];
      });

      const isLastPage = page >= data.pagination.totalPages;
      setHasMore(!isLastPage);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    setPage(1);
    setAllProduct([]);
    setHasMore(true);
  }, [category, search]);

  useEffect(() => {
    fetchProducts();
  }, [page, category, search]);

  const handleLoadMore = () => {
    if (!loading) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <div className="w-full px-4 sm:px-8 md:px-16 lg:px-20">
      <Breadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "All Products" },
        ]}
      />

      <InfiniteScroll
        dataLength={allProduct.length}
        next={handleLoadMore}
        hasMore={hasMore}
        loader={
          <div className="flex flex-wrap gap-5 mt-3">
            {Array(8)
              .fill(0)
              .map((_, i) => (
                <SkeletonCard key={i} />
              ))}
          </div>
        }
        endMessage={
          <div className="text-center p-4 bg-blue-50 my-5 rounded-md font-medium text-blue-500">
            No more products found
          </div>
        }
      >
        <div className="flex flex-wrap gap-5">
          {allProduct.map((product) => (
            <ProductCard key={product._id} {...product} />
          ))}
        </div>
      </InfiniteScroll>
    </div>
  );
};

export default AllProducts;
