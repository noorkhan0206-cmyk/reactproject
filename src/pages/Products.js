import plants from "../assets/plants";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/cartSlice";
import "./Products.css";

export default function Products() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div className="products">
      {plants.map((p) => (
        <div key={p.id} className="card">
          <img src={p.img} alt={p.name} />
          <h3>{p.name}</h3>
          <p>Category: {p.category}</p>
          <p>Price: ${p.price}</p>

          <button
            disabled={cartItems[p.id]}
            onClick={() => dispatch(addItem(p))}
          >
            {cartItems[p.id] ? "Added" : "Add To Cart"}
          </button>
        </div>
      ))}
    </div>
  );
}
