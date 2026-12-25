
import NFTCard from "./components/NFTCard";
import nftData from "./data/nftData";

function App() {
  return (
    <main className="app">
      <NFTCard nft={nftData} />
    </main>
  );
}

export default App;
