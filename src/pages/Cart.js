import { useSelector, useDispatch } from "react-redux";
import { increaseItem, decreaseItem, deleteItem } from "../redux/cartSlice";
import { Link } from "react-router-dom";

export default function Cart() {
  const dispatch = useDispatch();
  const { items, totalCount, totalPrice } = useSelector((state) => state.cart);

  return (
    <div style={{ padding: 30 }}>
      <h2>Shopping Cart</h2>
      <p>Total Items: {totalCount}</p>
      <p>Total Price: ${totalPrice}</p>

      {Object.values(items).map((item) => (
        <div key={item.id} style={{ marginBottom: 20, borderBottom: "1px solid #ddd", paddingBottom: 20 }}>
          <img src={item.img} alt={item.name} width="120" />

          <h3>{item.name}</h3>
          <p>Price: ${item.price}</p>
          <p>Quantity: {item.quantity}</p>

          <button onClick={() => dispatch(increaseItem(item.id))}>+</button>
          <button onClick={() => dispatch(decreaseItem(item.id))}>−</button>
          <button onClick={() => dispatch(deleteItem(item.id))}>Delete</button>
        </div>
      ))}

      <button style={{ padding: 10, background: "gray", border: "none" }}>
        Checkout (Coming Soon)
      </button>

      <br /><br />

      <Link to="/products">
        <button style={{ padding: 10, background: "green", color: "white", border: "none" }}>
          Continue Shopping
        </button>
      </Link>
    </div>
  );
}
