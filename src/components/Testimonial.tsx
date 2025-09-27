import React from 'react';
import { Star } from 'lucide-react';

interface TestimonialProps {
  name: string;
  role: string;
  image: string;
  content: string;
  rating: number;
  bandScore: string;
}

const Testimonial: React.FC<TestimonialProps> = ({ name, role, image, content, rating, bandScore }) => {
  return (
    <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
      <div className="flex items-center space-x-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
        ))}
      </div>
      
      <blockquote className="text-gray-700 mb-6 leading-relaxed">
        "{content}"
      </blockquote>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <img
            className="h-12 w-12 rounded-full object-cover"
            src={image}
            alt={name}
          />
          <div>
            <div className="font-semibold text-gray-900">{name}</div>
            <div className="text-sm text-gray-600">{role}</div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-blue-600">{bandScore}</div>
          <div className="text-xs text-gray-600">Band Score</div>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
