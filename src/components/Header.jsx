import { use } from "react";
import logoImg from "../assets/logo.jpg";
import CartContext from "../store/CartContext";
import Button from "./ui/Button";
import UserProgressContext from "../store/UserProgressContext";

function Header() {
  const { items } = use(CartContext);
  const { showCart } = use(UserProgressContext);
  const totalCartItems = items.reduce((acc, item) => {
    return acc + item.quantity;
  }, 0);

  const handleShowCart = () => {
    showCart();
  };

  return (
    <header id="main-header">
      <div id="title">
        <img src={logoImg} alt="logo-img" />
        <h1>ReactFood</h1>
      </div>
      <nav>
        <Button textOnly onClick={handleShowCart}>
          Cart({totalCartItems})
        </Button>
      </nav>
    </header>
  );
}

export default Header;
