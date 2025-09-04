# gHub - Premium Audio E-commerce Platform

A modern, responsive React-based e-commerce application specializing in premium audio products including headphones, earbuds, wearables, and speakers. Built with React 19, Vite, and Tailwind CSS for optimal performance and user experience.

## 🚀 Features

- **Product Catalog**: Browse comprehensive collection of premium audio products
- **Shopping Cart**: Add/remove items with quantity management and real-time total calculation
- **Wishlist**: Save favorite products for later
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Local Storage**: Persistent cart and wishlist data across sessions
- **Product Filtering**: Category-based filtering and sorting options
- **Toast Notifications**: User feedback for cart operations
- **Modern UI/UX**: Clean, professional interface with smooth animations

## 🛠️ Technologies & Stack

- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.2
- **Styling**: Tailwind CSS 4.1.12 + DaisyUI 5.1.6
- **Routing**: React Router DOM 7.8.2
- **State Management**: React Hooks (useState, useEffect)
- **Icons**: React Icons 5.5.0
- **Notifications**: React Toastify 11.0.5
- **Data Persistence**: Local Storage + LocalForage 1.10.0
- **Development**: ESLint, Prettier, PostCSS

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd gHub
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🚀 How to Run

### Development Mode

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

### Linting

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── CartList/        # Shopping cart item display
│   ├── CartPage/        # Main cart page with order summary
│   ├── DeliveryInfo/    # Shipping and delivery information
│   ├── ErrorPage/       # 404 and error handling
│   ├── FeaturedProduct/ # Individual featured product card
│   ├── FeaturedProducts/# Featured products showcase
│   ├── Footer/          # Site footer
│   ├── Hero/            # Landing page hero section
│   ├── Home/            # Main homepage component
│   ├── Navbar/          # Navigation header
│   ├── Product/         # Individual product card
│   ├── Products/        # Products listing page
│   ├── Root/            # Main layout wrapper
│   ├── Utilities/       # Helper functions
│   └── WishlistPage/    # Wishlist management
├── assets/              # Static assets (images)
├── App.jsx              # Main app component
├── main.jsx             # Application entry point
└── index.css            # Global styles
```

## 🔧 Components & Utilities

### Core Components

- **Root**: Main layout wrapper with navigation, content outlet, and footer
- **Navbar**: Responsive navigation with cart and wishlist icons
- **Hero**: Landing page hero section with call-to-action buttons
- **Products**: Product grid with filtering and sorting capabilities
- **Product**: Individual product card with add-to-cart functionality
- **CartPage**: Shopping cart with quantity management and order summary
- **WishlistPage**: Saved products management

### Utilities

- **addToDb.js**: Local storage management for cart operations
  - `addToLocalStorage(id)`: Adds product to cart with duplicate prevention
  - `getFromLocalStorage()`: Retrieves cart data from localStorage

### Key Features Implementation

#### Shopping Cart System

```javascript
// Cart state management
const [cartItems, setCartItems] = useState([]);
const [shippingFeeAmount, setShippingFeeAmount] = useState(0);

// Quantity updates
const updateQuantity = (id, newQuantity) => {
  setCartItems((prev) =>
    prev.map((item) =>
      item.id === id ? { ...item, quantity: Math.max(1, newQuantity) } : item,
    ),
  );
};
```

#### Local Storage Integration

```javascript
// Add to cart with duplicate prevention
const addToLocalStorage = (id) => {
  const storedCart = getFromLocalStorage();
  if (storedCart.includes(id)) {
    toast.error("Item already in cart");
  } else {
    const newCart = [...storedCart, parseInt(id)];
    localStorage.setItem("cart", JSON.stringify(newCart));
    toast.success("Item added to cart");
  }
};
```

#### Product Filtering

- Category-based filtering (Headphones, Earbuds, Wearables, Speakers)
- Sorting options (Price: Low to High, High to Low, Highest Rated, Name: A to Z)

## 📖 Usage Instructions

### Adding Products to Cart

1. Navigate to Products page (`/products`)
2. Click "Add to Cart" button on any product
3. View cart icon in navbar for item count
4. Access cart page (`/cart`) to manage items

### Managing Cart

- **Update Quantity**: Use +/- buttons to adjust item quantities
- **Remove Items**: Click remove button to delete items
- **Order Summary**: View subtotal, shipping, and total costs
- **Checkout**: Click "Purchase Now" to proceed (implementation pending)

### Wishlist Management

1. Click heart icon on any product to add to wishlist
2. Access wishlist page (`/wishlist`) to view saved items
3. Remove items or move them to cart

### Navigation

- **Home**: Landing page with hero section and featured products
- **Products**: Complete product catalog with filtering
- **Cart**: Shopping cart management
- **Wishlist**: Saved products

## 🔄 Dynamic Functionalities

### Real-time Cart Updates

- Cart state updates immediately when adding/removing items
- Quantity changes reflect in real-time total calculations
- Local storage persistence across browser sessions

### Product Data Management

- Products loaded from JSON files (`gadgetsData.json`, `featuredProductsData.json`)
- Dynamic routing with data loaders for optimal performance
- Responsive grid layout adapting to different screen sizes

### User Experience Features

- Toast notifications for cart operations
- Smooth hover animations and transitions
- Mobile-responsive design with collapsible navigation
- Interactive product cards with hover effects

## 🎯 Key Features Explained

### Shopping Cart System

The cart system uses React state management combined with localStorage for persistence:

- Products are stored as IDs in localStorage
- Cart items are reconstructed from product data and stored IDs
- Real-time calculations for subtotal, shipping, and total
- Quantity validation (minimum 1 item)

### Product Management

- **Categories**: Headphones, Earbuds, Wearables, Speakers
- **Product Data**: Includes title, price, ratings, specifications, and images
- **Filtering**: Dropdown-based category and sorting filters
- **Responsive Grid**: Adapts from 2 columns on mobile to 4 on desktop

### Local Storage Strategy

- Cart data persists across browser sessions
- Prevents duplicate items in cart
- Efficient data retrieval and storage
- Fallback to empty arrays for new users

## 🚧 Future Enhancements

- **User Authentication**: Login/signup system
- **Payment Integration**: Stripe or PayPal integration
- **Search Functionality**: Product search with filters
- **User Reviews**: Product rating and review system
- **Order History**: Track previous purchases
- **Admin Panel**: Product management dashboard

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## 🔍 Troubleshooting

### Common Issues

- **Port conflicts**: If port 5173 is busy, Vite will automatically use the next available port
- **Build errors**: Ensure all dependencies are installed with `npm install`
- **Local storage issues**: Clear browser cache and localStorage if cart data becomes corrupted

### Performance Tips

- Use React DevTools for component debugging
- Monitor localStorage usage for large cart data
- Implement lazy loading for product images in production

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
