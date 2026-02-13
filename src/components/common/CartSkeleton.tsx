export const CartSkeleton = () => {
  return (
    <div className="lg:col-span-2 order-2 lg:order-1">
      <div className="space-y-0">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 py-4 border-b border-gray-300"
          >
            {/* Image Skeleton */}
            <div className="w-full sm:w-24 sm:h-24 flex-shrink-0">
              <div className="w-full h-32 sm:h-full bg-gray-200 animate-pulse rounded" />
            </div>

            {/* Content Skeleton */}
            <div className="flex-grow flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              {/* Title and ID */}
              <div className="flex-grow min-w-0">
                <div className="h-5 bg-gray-200 animate-pulse rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-200 animate-pulse rounded w-1/3" />
              </div>

              {/* Quantity Controls Skeleton */}
              <div className="flex items-center gap-2 bg-gray-100 px-2 sm:px-3 py-2 rounded w-fit">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-200 animate-pulse rounded" />
                <div className="w-6 sm:w-8 h-5 bg-gray-200 animate-pulse rounded" />
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-200 animate-pulse rounded" />
              </div>

              {/* Price and Delete Skeleton */}
              <div className="flex items-center justify-between sm:gap-2">
                <div className="h-6 bg-gray-200 animate-pulse rounded w-16" />
                <div className="w-5 h-5 bg-gray-200 animate-pulse rounded flex-shrink-0 ml-2" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};