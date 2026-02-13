import { useNavigate } from "react-router-dom";
import { useAddToCartMutation, useGetCartItemsQuery } from "../redux/services/cartApi";
import { useAuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

export const useCart = () => {
  const navigate = useNavigate();
  const { userId } = useAuthContext();

  const [addToCart] = useAddToCartMutation();
  const { data: cartItems } = useGetCartItemsQuery(undefined, { skip: !userId });

  const subTotal = cartItems?.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  );
  const handleAddToCart = (productId: string) => {
    if (!userId) {
      navigate("/auth/login");
      return;
    }
    cartItems?.find((item) => item.product._id === productId)?.quantity === 10
      ? toast.info("Maximum quantity reached for this product.")
      :
      addToCart({ productId });

  };

  return { handleAddToCart, subTotal };
};
