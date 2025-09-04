import { toast } from "react-toastify";

const addToLocalStorage = (id) => {
  const storedCart = getFromLocalStorage();
  if (storedCart.includes(id)) {
    toast.error("Item already in cart", { autoClose: 1000 });
  } else {
    const newCart = [...storedCart, parseInt(id)];
    localStorage.setItem("cart", JSON.stringify(newCart));
    toast.success("Item added to cart", { autoClose: 1000 });
  }
};

export const getFromLocalStorage = () => {
  const storedData = localStorage.getItem("cart");
  if (storedData) {
    return JSON.parse(storedData);
  }

  return [];
};

export default addToLocalStorage;
