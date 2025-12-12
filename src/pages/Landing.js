import { Link } from "react-router-dom";
import "./Landing.css";

export default function Landing() {
  return (
    <div className="landing">
      <h1>GreenLeaf Houseplants</h1>
      <p>We bring nature into your home with fresh, beautiful plants.</p>

      <Link to="/products">
        <button className="start-btn">Get Started</button>
      </Link>
    </div>
  );
}
