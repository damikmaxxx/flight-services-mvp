import React from 'react';
import type { CartItem } from '../types';
import { formatPrice } from '../utils/formatPrice';

interface SummaryProps {
  cart: CartItem[];
  totalPrice: number;
  onRemove: (cartId: string) => void;
  onCheckout: () => void;
}

export const Summary: React.FC<SummaryProps> = ({ cart, totalPrice, onRemove, onCheckout }) => {
  const isDisabled = cart.length === 0;

  return (
    <div className="summary">
      <h2 className="summary-title">Ваш выбор</h2>
      
      {isDisabled ? (
        <p className="summary-empty">Вы пока ничего не выбрали</p>
      ) : (
        <ul className="summary-list">
          {cart.map((item) => (
            <li key={item.cartId} className="summary-item">
              <span>{item.title}</span>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <b>{formatPrice(item.price)}</b>
                <button 
                  className="summary-item-remove"
                  onClick={() => onRemove(item.cartId)}
                  title="Удалить"
                >
                  &times;
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="summary-total">
        <span>Итого:</span>
        <span>{formatPrice(totalPrice)}</span>
      </div>

      <button 
        className="btn-checkout" 
        onClick={onCheckout}
        disabled={isDisabled}
        style={{ 
          opacity: isDisabled ? 0.5 : 1, 
          cursor: isDisabled ? 'not-allowed' : 'pointer' 
        }}
      >
        Оформить заказ
      </button>
    </div>
  );
};