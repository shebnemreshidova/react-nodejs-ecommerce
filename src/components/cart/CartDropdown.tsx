import { useNavigate } from "react-router-dom";
import { useGetCartItemsQuery, useRemoveCartMutation, type CartProduct } from "../../redux/services/cartApi";
import Button from "../common/Button";
import { useCartContext } from "../../context/CartContext";
import { useCart } from "../../hooks/useCart";
import { useEffect, useRef } from "react";
import { ShoppingCart, X } from "lucide-react";
import { CartItemSkeleton } from "../common/CartItemSkeleton";
import { EmptyCart } from "../common/EmptyCart";
import { useAuthContext } from "../../context/AuthContext";

const CartDropdown = () => {
  const {userId}=useAuthContext();
  const { data: cartItems, isLoading } = useGetCartItemsQuery(undefined,{skip:!userId});
  const [removeCart] = useRemoveCartMutation();
  const { setShowDropdown, showDropdown } = useCartContext();
  const { subTotal } = useCart();
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    }

    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showDropdown, setShowDropdown]);

  const handleNavigate = () => {
    navigate("/cart");
    setShowDropdown(false);
  };


  return (
    <div
      ref={dropdownRef}
      className="fixed right-0 top-15 mt-2 w-96 bg-white rounded-lg shadow-2xl z-[100] overflow-hidden border border-gray-100"
    >
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 px-4 py-3 flex items-center justify-between border-b border-blue-200">
        <div className="flex items-center gap-2">
          <ShoppingCart size={20} className="text-blue-600" />
          <h3 className="font-bold text-gray-800">Cart</h3>
        </div>
        <button
          onClick={() => setShowDropdown(false)}
          className="p-1 hover:bg-blue-200 rounded-lg transition-colors"
        >
          <X size={18} className="text-gray-600" />
        </button>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {isLoading ? (
          <>
            {[1, 2, 3, 3].map((i) => (
              <CartItemSkeleton key={i} />
            ))}
          </>
        ) : cartItems && cartItems.length > 0 ? (
          <div>
            {cartItems
              .map((item: CartProduct) => (
                <div
                  key={item._id}
                  className="px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex gap-3">
                    <div className="flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg bg-gray-100"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-800 text-sm truncate hover:text-blue-600 cursor-pointer transition-colors">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        Amount: {item.quantity}
                      </p>
                      <p className="text-blue-600 font-bold text-sm mt-1">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        removeCart({ productId: item.product._id })
                      }
                      className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-1 rounded transition-colors">
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))
              .reverse()
              .slice(0, 3)}
          </div>
        ) : (
          <EmptyCart />
        )}
      </div>
      {cartItems && cartItems.length > 4 && (
        <div className="px-4 py-2 border-t border-gray-100 bg-gray-50">
          <button
            onClick={handleNavigate}
            className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors"
          >
            {cartItems.length - 3} Show more products...
          </button>
        </div>
      )}

      {cartItems && cartItems.length > 0 && (
        <div className="border-t border-gray-100 bg-gradient-to-r from-gray-50 to-white px-4 py-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-700 font-medium">Total:</span>
            <span className="text-xl font-bold text-blue-600">
              ${subTotal?.toFixed(2)}
            </span>
          </div>
          <Button
            onClick={handleNavigate}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            View Cart
          </Button>
        </div>
      )}
    </div>
  );
};

export default CartDropdown;