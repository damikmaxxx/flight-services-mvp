import { useState, useMemo } from 'react';
import { SERVICES } from './data/services';
import type { Service, CartItem } from './types';
import { formatPrice } from './utils/formatPrice';
import { ServiceCard } from './components/ServiceCard';
import { Summary } from './components/Summary';
import './App.css';

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleAdd = (service: Service) => {
    const newItem: CartItem = {
      ...service,
      cartId: crypto.randomUUID(),
    };
    setCart((prev) => [...prev, newItem]);
  };

  const handleRemove = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const totalPrice = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  }, [cart]);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    alert(`Заказ оформлен на сумму ${formatPrice(totalPrice)}! \nСпасибо за покупку.`);
    setCart([]);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Дополнительные услуги</h1>
      </header>

      <div className="layout">
        <div className="services-list">
          {SERVICES.map((service) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              onAdd={handleAdd} 
            />
          ))}
        </div>
        <Summary 
          cart={cart}
          totalPrice={totalPrice}
          onRemove={handleRemove}
          onCheckout={handleCheckout}
        />
      </div>
    </div>
  );
}

export default App;