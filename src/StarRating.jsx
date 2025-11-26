import { range } from './util'; // adjust path if needed
function StarRating({ rating }) {
  console.log(rating);
  // TODO
  /* Your job is to repeat this element
    based on the `rating` prop.
    If the rating is 4, we need 4 copies.
  */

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
