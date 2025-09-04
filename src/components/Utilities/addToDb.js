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

export const addToWishlist = (id) => {
  const storedWishlist = getFromWishlist();
  if (storedWishlist.includes(id)) {
    toast.error("Item already in wishlist", { autoClose: 1000 });
  } else {
    const newWishlist = [...storedWishlist, parseInt(id)];
    localStorage.setItem("wishlist", JSON.stringify(newWishlist));
    toast.success("Item added to wishlist", { autoClose: 1000 });
  }
};

export const getFromWishlist = () => {
  const storedData = localStorage.getItem("wishlist");
  if (storedData) {
    return JSON.parse(storedData);
  }
  return [];
};

export default addToLocalStorage;
