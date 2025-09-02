import { use } from "react";
import Modal from "./ui/Modal";
import CartContext from "../store/CartContext";
import { currencyFormatter } from "../util/formatting";
import UserProgressContext from "../store/UserProgressContext";
import Button from "./ui/Button";
import CartItem from "./CartItem";

export default function Cart() {
  const { items, addItem, removeItem } = use(CartContext);
  const { progress, hideCart, showCheckout } = use(UserProgressContext);
  const totalCart = items.reduce((acc, item) => {
    return acc + item.quantity * item.price;
  }, 0);
  const handleCloseCart = () => {
    hideCart();
  };
  const handleCheckout = () => {
    showCheckout();
  };

  return (
    <Modal
      className="cart"
      open={progress === "cart"}
      onClose={progress === "cart" ? handleCloseCart : null }
    >
      <h2>Your Cart</h2>
      <ul>
        {items.map((item) => {
          return (
            <CartItem
              item={item}
              key={item.id}
              onIncrease={() => addItem(item)}
              onDecrease={() => removeItem(item.id)}
            />
          );
        })}
      </ul>
      <p className="cart-total">{currencyFormatter.format(totalCart)}</p>
      <p className="modal-actions">
        <Button textOnly onClick={handleCloseCart}>
          Close
        </Button>
        {items.length > 0 && (
          <Button onClick={handleCheckout}>Go to Checkout</Button>
        )}
      </p>
    </Modal>
  );
}
