import { FaMinus, FaPlus } from "react-icons/fa";
import { FaTrashCan } from "react-icons/fa6";

const CartList = ({ cartItems, updateQuantity, removeItem }) => {
  return (
    <>
      {cartItems.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between rounded-2xl border border-gray-200 p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="h-24 w-24">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-bold">{item.title}</h2>
              <p className="text-sm text-gray-500">{item.category}</p>
              <p className="inline-flex text-sm">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="rounded-l-lg border border-gray-500 px-2 py-1 hover:text-red-700"
                  disabled={item.quantity === 1}
                >
                  <FaMinus className="transition-transform duration-300 hover:scale-110" />
                </button>
                <span className="border-t border-b border-gray-500 px-3 py-1 text-gray-500">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="rounded-r-lg border border-gray-500 px-2 py-1 hover:text-green-700"
                >
                  <FaPlus className="transition-transform duration-300 hover:scale-110" />
                </button>
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end justify-between gap-6 px-4">
            <div
              className="cursor-pointer text-lg text-gray-500 transition-all duration-300 hover:text-red-500"
              onClick={() => removeItem(item.id)}
            >
              <FaTrashCan />
            </div>
            <div className="flex flex-col items-end justify-end">
              <p className="text-lg font-bold">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <p className="text-sm text-gray-500">
                ${item.price.toFixed(2)} each
              </p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default CartList;
