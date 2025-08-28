import React from 'react';
import { 
  Construction, 
  Clock, 
  AlertCircle 
} from 'lucide-react';

const Placeholder = ({ title, description, icon: Icon = Construction }) => {
  return (
    <div className="flex items-center justify-center h-96">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-yellow-100 rounded-full">
            <Icon className="h-12 w-12 text-yellow-600" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{title}</h1>
        <p className="text-lg text-gray-600 mb-8 max-w-md">
          {description}
        </p>
        
        <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            <span>Em desenvolvimento</span>
          </div>
          <div className="flex items-center">
            <AlertCircle className="h-4 w-4 mr-1" />
            <span>Em breve</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Placeholder;
