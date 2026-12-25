
import "../styles/NFTInfo.css";

function NFTInfo({ title, description, price, time }) {
  return (
    <div className="nft-info">
      <h2>{title}</h2>

      <p className="nft-description">
        {description}
      </p>

      <div className="nft-details">
        <span className="nft-price">♦ {price}</span>
        <span className="nft-time">◷ {time}</span>
      </div>
    </div>
  );
}

export default NFTInfo;
