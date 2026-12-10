function Card({ image, alt, title, text, price }) {
  return (
    <article className="card">
      <img src={image} alt={alt} />
      <h2>{title}</h2>
      <p>{text}</p>
      <p className="card-price">{price}</p>
    </article>
  );
}

export default Card;
