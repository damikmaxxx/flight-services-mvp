import React from 'react';
import type { Service } from '../types';
import { formatPrice } from '../utils/formatPrice';

interface ServiceCardProps {
  service: Service;
  onAdd: (service: Service) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onAdd }) => {
  return (
    <div className="card">
      <div className="card-top">
        <span className="card-title">{service.title}</span>
        <span className="card-price">{formatPrice(service.price)}</span>
      </div>
      <p className="card-desc">{service.description}</p>
      <button 
        className="btn-add"
        onClick={() => onAdd(service)}
      >
        Добавить +
      </button>
    </div>
  );
};