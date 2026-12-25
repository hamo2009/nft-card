
import "../styles/NFTImage.css";

function NFTImage({ image, title }) {
  return (
    <div className="nft-image">
      <img src={image} alt={title} />

      <div className="nft-image-overlay">
        <span>◉</span>
      </div>
    </div>
  );
}

export default NFTImage;
