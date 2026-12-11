
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="card">

        <div className="image">
          <img src="/src/assets/image-equilibrium.jpg" alt="Equilibrium" />
          <div className="eye">
            <img src="/src/assets/icon-view.svg" alt="View" />
          </div>
        </div>

        <h3>Equilibrium #3429</h3>

        <p className="description">
          Our Equilibrium collection promotes
          balance and calm.
        </p>

        <div className="details">
          <span className="price">♦ 0.041 ETH</span>
          <span className="time">◷ 3 days left</span>
        </div>

        <div className="line"></div>

        <div className="author">
          <img className="avatar" src="/src/assets/image-avatar.png" alt="Avatar" />
          <p>
            Creation of <span>Jules Wyvern</span>
          </p>
        </div>

      </div>
    </div>
  );
}

export default App;
