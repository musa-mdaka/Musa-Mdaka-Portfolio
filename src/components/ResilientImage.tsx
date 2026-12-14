import React, { useState } from 'react';
import { Code2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  fit = 'cover',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#ECEAE4] text-[#52525B] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Code2 className="w-7 h-7 mb-2 text-[#FF4D00]" aria-hidden="true" />
        <span className="font-display text-sm font-medium text-[#111111]">
          {title || alt}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden ${
        fit === 'contain' ? 'bg-white' : 'bg-[#ECEAE4]'
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full ${
          fit === 'contain' ? 'object-contain p-6 lg:p-8' : 'object-cover'
        } ${imgClassName}`}
      />
    </div>
  );
};
