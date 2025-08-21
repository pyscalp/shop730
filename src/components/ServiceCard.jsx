import React from 'react';
import Card from './Card';

const ServiceCard = ({ icon: Icon, title, description }) => {
  return (
    <Card animate={true} className="text-center">
      <div className="p-4 bg-primary/10 rounded-full inline-flex mb-6">
        <Icon size={48} className="text-primary" />
      </div>
      <h3 className="text-xl font-semibold text-text mb-3">{title}</h3>
      <p className="text-lightText">{description}</p>
    </Card>
  );
};

export default ServiceCard;