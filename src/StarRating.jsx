import { range } from './util'; 
function StarRating({ rating }) {
  
  // TODO
  return (
    <div className="star-wrapper">
      {range(rating).map(() => (
        <img
          key={crypto.randomUUID()}
          alt=""
          className="gold-star"
          src="./star.svg"
        />
      ))}
    </div>
  );
}

export default StarRating;
