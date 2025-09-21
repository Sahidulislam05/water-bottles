import "./Bottle.css";
const Bottle = ({ bottle, handleAddToCart }) => {
  const { img, name, price, stock, ratingsCount, seller } = bottle;
  //   console.log(bottle);
  return (
    <div className="card bottle">
      <img src={img} alt="" />
      <h3> {name} </h3>
      <h4>$ {price} </h4>
      <h4>{stock} remaining </h4>
      <p>Ratings: {ratingsCount}</p>
      <p>seller: {seller}</p>
      <button onClick={() => handleAddToCart(bottle)}>Buy now</button>
    </div>
  );
};

export default Bottle;
