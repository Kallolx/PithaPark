import React from 'react';
import logo from '../../assets/logo.png';

interface LogoPlaceholderProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const LogoPlaceholder: React.FC<LogoPlaceholderProps> = ({
  className = '',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14',
  };

  return (
    <img 
      src={logo} 
      alt="Logo" 
      className={`object-contain ${sizeClasses[size]} ${className}`} 
    />
  );
};
