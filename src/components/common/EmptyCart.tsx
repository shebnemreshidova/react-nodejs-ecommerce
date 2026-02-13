import { ShoppingCart } from "lucide-react";

export   const EmptyCart = () => (
    <div className="flex flex-col items-center justify-center py-12 px-6">
      <ShoppingCart size={48} className="text-gray-300 mb-4" />
      <h3 className="text-gray-600 font-medium text-center">
Your cart is empty.   </h3>
      <p className="text-gray-400 text-sm text-center mt-1">
        Discover products to start shopping.   
      </p>
    </div>
  );