function CardComponant({ name, info, imgUrl }) {
  return (
    <>
      <div className="card">
        <img src={imgUrl} alt="Image card" className="card-image" />
        <div className="card-contant">
          <p className="user-name">{name}</p>
          <p className="info">{info}</p>
        </div>
      </div>
    </>
  );
}

export default CardComponant;
