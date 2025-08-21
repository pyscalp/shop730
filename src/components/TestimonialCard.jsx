import React from 'react';
import Card from './Card';
import { Quote } from 'lucide-react';

const TestimonialCard = ({ quote, author, position }) => {
  return (
    <Card animate={true} className="text-center">
      <Quote size={40} className="text-accent mx-auto mb-4" />
      <p className="text-lg italic text-lightText mb-4">"{quote}"</p>
      <p className="font-semibold text-text">{author}</p>
      <p className="text-sm text-gray-500">{position}</p>
    </Card>
  );
};

export default TestimonialCard;