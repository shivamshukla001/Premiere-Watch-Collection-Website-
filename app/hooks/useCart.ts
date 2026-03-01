'use client';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/redux/store';
import { AppDispatch } from '@/app/redux/store';
import { CartItem } from '@/app/redux/cartslice';  // ✅ FIXED path
import { addToCart, removeFromCart, updateQuantity, clearCart } from '@/app/redux/cartslice';  // ✅ FIXED path

export const useCart = () => {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.cart.items);
  
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const addItem = (product: any) => {  // ✅ Accepts ANY product shape
    dispatch(addToCart({ 
      id: product.id,
      title: product.title,  // ✅ Maps name → title
      price: product.price,
      imageUrl: product.imageUrl,
      quantity: 1 
    }));
  };

  const removeItem = (id: number) => {
    dispatch(removeFromCart(id));
  };

  const changeQuantity = (id: number, quantity: number) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const emptyCart = () => {
    dispatch(clearCart());
  };

  return {
    items,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    changeQuantity,
    emptyCart
  };
};
