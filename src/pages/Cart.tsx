import { ShoppingCartIcon } from "lucide-react";
import Order from "../components/cart/Order";
import ShoppingCart from "../components/cart/ShoppingCart";
import Breadcrumb from "../components/common/Breadcrumb";
import { useGetCartItemsQuery } from "../redux/services/cartApi";
import { CartItemSkeleton } from "../components/common/CartItemSkeleton";
import { useAuthContext } from "../context/AuthContext";
const Cart = () => {
  const {userId}=useAuthContext();
  const { data: cartItems, isLoading } = useGetCartItemsQuery(undefined,{skip:!userId});

  return (
    <div className="px-3 sm:px-4 md:px-8 lg:px-16 xl:px-20 py-4 sm:py-8">
      <Breadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Shopping Cart" },
        ]}
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {isLoading ? (
          <CartItemSkeleton />
        ) : (

          <ShoppingCart cartItems={cartItems || []} />
        )}
        <Order />
      </div>
      {cartItems?.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 px-6 w-full ">
          <ShoppingCartIcon size={48} className="text-gray-300 mb-4" />
          <h3 className="text-gray-600 font-medium text-center">
            Your cart is empty.   </h3>
          <p className="text-gray-400 text-sm text-center mt-1">
            Discover products to start shopping.
          </p>
        </div>

      )}
    </div>
  );
};

export default Cart;