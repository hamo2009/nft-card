
import NFTImage from "./NFTImage";
import NFTInfo from "./NFTInfo";
import Creator from "./Creator";
import "../styles/NFTCard.css";

function NFTCard({ nft }) {
  return (
    <div className="nft-card">
      <NFTImage
        image={nft.image}
        title={nft.title}
      />

      <NFTInfo
        title={nft.title}
        description={nft.description}
        price={nft.price}
        time={nft.time}
      />

      <Creator
        avatar={nft.avatar}
        creator={nft.creator}
      />
    </div>
  );
}

export default NFTCard;
