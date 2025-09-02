import { use } from "react";
import Modal from "./ui/Modal";
import UserProgressContext from "../store/UserProgressContext";
import CartContext from "../store/CartContext";
import { currencyFormatter } from "../util/formatting";
import Input from "./ui/Input";
import Button from "./ui/Button";
import useHttp from "../hooks/useHttp";
import Error from "./Error";

const requestConfig = {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
};
function Checkout() {
  const { items, clearCart } = use(CartContext);
  const { progress, hideCheckout } = use(UserProgressContext);
  const {
    data,
    isLoading: isSending,
    error,
    sendRequest,
    clearData,
  } = useHttp("http://localhost:3000/orders", requestConfig);

  const totalCart = items.reduce((acc, item) => {
    return acc + item.quantity * item.price;
  }, 0);

  const handleClose = () => {
    hideCheckout();
  };
  //submit order
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const customerData = Object.fromEntries(formData.entries());

    sendRequest(
      JSON.stringify({
        order: {
          items,
          customer: customerData,
        },
      })
    );
    e.target.reset();
  };

  let actions = (
    <>
      <Button type="button" textOnly onClick={handleClose}>
        Close
      </Button>
      <Button>Submit Order</Button>
    </>
  );
  //loading
  if (isSending) {
    actions = <span>Sending order data...</span>;
  }
  // reset Cart
  const handleFinished = () => {
    hideCheckout();
    clearCart();
    clearData();
  };

  // success Fetching
  if (data && !error) {
    return (
      <Modal open={progress === "checkout"} onClose={handleFinished}>
        <h2>Success!</h2>
        <p>Your order was submitted Successfully.</p>
        <p>we will get back to you with more details via email</p>
        <p className="modal-actions">
          <Button onClick={handleFinished}>ok</Button>
        </p>
      </Modal>
    );
  }
  return (
    <Modal open={progress === "checkout"} onClose={handleClose}>
      <form onSubmit={handleSubmit}>
        <h2>Checkout</h2>
        <p>Total Amount: {currencyFormatter.format(totalCart)}</p>
        <Input label="Full Name" id="name" type="text" />
        <Input label="E-Mail Address" id="email" type="email" />
        <Input label="street" id="street" type="text" />
        <div className="control-row">
          <Input label="Postal Code" id="postal-code" type="text" />
          <Input label="City" id="city" type="text" />
        </div>

        {error && <Error title="Failed to  submit order" message={error} />}
        <p className="modal-actions">{actions}</p>
      </form>
    </Modal>
  );
}

export default Checkout;
