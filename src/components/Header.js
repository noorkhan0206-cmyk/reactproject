import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  const totalCount = useSelector((state) => state.cart.totalCount);

  return (
    <header style={{ padding: 15, background: "#eee", display: "flex", justifyContent: "space-between" }}>
      <div>
        <Link to="/" style={{ marginRight: 20 }}>Home</Link>
        <Link to="/products" style={{ marginRight: 20 }}>Plants</Link>
        <Link to="/cart">Cart</Link>
      </div>

      <div>
        🛒 {totalCount}
      </div>
    </header>
  );
}
