import { useState, useEffect } from 'react';
import { OrderItem } from '@/lib/types';

export function useOrder() {
  const [order, setOrder] = useState<OrderItem[]>(() => {
    const saved = localStorage.getItem('pesvebi_order');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('pesvebi_order', JSON.stringify(order));
  }, [order]);

  const addToOrder = (id: number, name: string, category: string) => {
    setOrder(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing) {
        return prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id, name, category, quantity: 1 }];
    });
  };

  const removeFromOrder = (id: number) => {
    setOrder(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setOrder(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const clearOrder = () => setOrder([]);

  return { order, addToOrder, removeFromOrder, updateQuantity, clearOrder };
}
