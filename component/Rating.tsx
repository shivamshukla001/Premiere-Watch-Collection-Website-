'use client';
import { useState } from 'react';
import { Star, StarFill } from 'react-bootstrap-icons';

interface RatingProps {
  value?: number;        
  text?: string;         
  readonly?: boolean;    
  size?: number;         
}

const Rating: React.FC<RatingProps> = ({
  value = 0,
  text = '',
  readonly = true,
  size = 16
}) => {
  const [hoverRating, setHoverRating] = useState(0);

  const stars = [];
  for (let i = 1; i <= 5; i++) {
    // Full star logic
    const isFull = i <= (hoverRating || value!);
    const isHalf = !isFull && i === Math.ceil(value!) && value! % 1 >= 0.5;

    stars.push(
      <span
        key={i}
        className={`star ${readonly ? 'readonly' : 'interactive'}`}
        style={{ fontSize: `${size}px`, cursor: readonly ? 'default' : 'pointer' }}
        onMouseEnter={readonly ? undefined : () => setHoverRating(i)}
        onMouseLeave={readonly ? undefined : () => setHoverRating(0)}
        onClick={readonly ? undefined : () => {/* handle rating */}}
      >
        {isFull ? (
          <StarFill className="text-warning" />
        ) : isHalf ? (
          <span className="half-star">
            <StarFill className="text-warning" style={{ width: '50%' }} />
            <Star className="text-muted" style={{ width: '50%', position: 'absolute' }} />
          </span>
        ) : (
          <Star className="text-muted" />
        )}
      </span>
    );
  }

  return (
    <div className="d-flex align-items-center gap-1">
      <div className="d-flex">
        {stars}
      </div>
      {text && (
        <span className="ms-1 small text-muted fw-medium">{text}</span>
      )}
    </div>
  );
};

export default Rating;
