function App() {
  const [cart, setCart] = React.useState([]);

  const products = [
    {
      id: 1,
      name: "Fast Charger",
      img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 2,
      name: "Headphones",
      img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 3,
      name: "Wireless Mouse",
      img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 4,
      name: "Keyboard",
      img: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=80"
    }
  ];

  const addToCart = (item) => {
    if (!cart.find(p => p.id === item.id)) {
      setCart([...cart, item]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  /* ENHANCED SCROLL ANIMATION */
  React.useEffect(() => {
    const elements = document.querySelectorAll(".animate-on-scroll");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.remove(
              "opacity-0",
              "translate-y-10",
              "scale-95"
            );
            entry.target.classList.add(
              "opacity-100",
              "translate-y-0",
              "scale-100"
            );
          }
        });
      },
      { threshold: 0.25 }
    );
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="font-sans bg-amber-900 min-h-screen">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center p-4 bg-blue-600 text-white shadow sticky top-0">
        <h1 className="font-bold text-lg">Tech Accessories</h1>
        <span className="font-medium">🛒 {cart.length}</span>
      </nav>

      {/* ABOUT US */}
      <section className="p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">About Us</h2>
        <p className="text-amber-200">
          We provide reliable, stylish, and performance-driven mobile and laptop
          accessories designed to make everyday technology simpler, faster, and
          more dependable for everyone.
        </p>
      </section>

      {/* THREE INFO BANNERS */}
      <section className="p-6 space-y-8">

        {/* BANNER 1 */}
        <div className="animate-on-scroll opacity-0 translate-y-10 scale-95 transition-all duration-700 ease-out relative rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65"></div>
          <div className="relative text-white p-6">
            <h3 className="text-2xl font-bold mb-3">
              Where You Can Find Us?
            </h3>
            <p className="text-amber-200 text-sm leading-relaxed">
              Our products are available through trusted online platforms as well
              as selected offline stores, ensuring easy access wherever you are.
              With fast delivery, responsive customer support, and consistent
              availability, we make sure quality tech accessories are always
              within your reach.
            </p>
          </div>
        </div>

        {/* BANNER 2 */}
        <div className="animate-on-scroll opacity-0 translate-y-10 scale-95 transition-all duration-700 ease-out relative rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65"></div>
          <div className="relative text-white p-6">
            <h3 className="text-2xl font-bold mb-3">
              Our Potential
            </h3>
            <p className="text-amber-200 text-sm leading-relaxed">
              Backed by innovation and customer trust, our potential lies in
              continuously evolving with technology trends. We focus on building
              durable, high-performance accessories that enhance productivity,
              comfort, and long-term usability for modern lifestyles.
            </p>
          </div>
        </div>

        {/* BANNER 3 */}
        <div className="animate-on-scroll opacity-0 translate-y-10 scale-95 transition-all duration-700 ease-out relative rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1603791440384-56cd371ee9a7"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65"></div>
          <div className="relative text-white p-6">
            <h3 className="text-2xl font-bold mb-3">
              Warranty Assurance
            </h3>
            <p className="text-amber-200 text-sm leading-relaxed">
              Every product we offer comes with reliable warranty support to give
              you complete peace of mind. Our commitment does not end at purchase;
              we ensure long-term satisfaction through quality assurance and
              dependable after-sales service.
            </p>
          </div>
        </div>

      </section>

      {/* WHY CHOOSE US */}
      <section className="relative p-6 overflow-hidden mt-6">
        <img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative text-white">
          <h2 className="text-2xl font-bold mb-3">Why Choose Us?</h2>
          <ul className="list-disc pl-5 space-y-1 text-amber-200">
            <li>Premium quality</li>
            <li>Affordable prices</li>
            <li>Modern design</li>
            <li>Customer satisfaction</li>
          </ul>
        </div>
      </section>

      {/* SERVICE FEATURES */}
      <section className="relative p-6 overflow-hidden mt-6">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative text-white">
          <h2 className="text-2xl font-bold mb-4">
            What Makes Our Service Better?
          </h2>
          <div className="flex flex-col gap-2 text-amber-200">
            <div>⚡ Fast Charging</div>
            <div>🎧 Clear Audio</div>
            <div>🖱 Smooth Control</div>
            <div>⌨ Long-lasting Keys</div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="p-6 bg-amber-800">
        <h2 className="text-2xl font-bold mb-4 text-white">Products</h2>
        <div className="flex flex-col gap-6">
          {products.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow text-center">
              <img
                src={item.img}
                alt={item.name}
                className="h-44 w-full object-contain rounded-lg mb-3"
              />
              <h3 className="font-semibold mb-3">{item.name}</h3>
              <button
                onClick={() => addToCart(item)}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CART */}
      <section className="p-6 bg-white">
        <h2 className="text-2xl font-bold mb-3">Your Cart</h2>
        {cart.length === 0 && (
          <p className="text-gray-500">Cart is empty</p>
        )}
        {cart.map(item => (
          <div key={item.id} className="flex justify-between items-center border-b py-2">
            <span>{item.name}</span>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </section>

{/* FOOTER */}
<footer className="bg-black text-white mt-10">
  <div className="p-8 grid grid-cols-1 md:grid-cols-4 gap-8">

    {/* COLUMN 1 : BRAND */}
    <div>
      <h2 className="text-2xl font-bold mb-3">Techztics</h2>
      <p className="text-gray-400 text-sm leading-relaxed">
        Reliable, modern and affordable tech accessories designed for
        everyday performance and long-term usability.
      </p>
    </div>

    {/* COLUMN 2 : CONTACT */}
    <div>
      <h3 className="font-semibold text-lg mb-3">Contact</h3>
      <ul className="space-y-2 text-sm text-gray-400">
        <li>📞 <span className="text-white">+91 6360055996</span></li>
        <li>📧 <span className="text-white">saman@gmail.com</span></li>
        <li>📍 <span className="text-white">India</span></li>
        <li>⏰ Mon – Sat: 10AM – 7PM</li>
      </ul>
    </div>

    {/* COLUMN 3 : QUICK LINKS */}
    <div>
      <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
      <ul className="space-y-2 text-sm text-gray-400">
        <li className="hover:text-white cursor-pointer">Home</li>
        <li className="hover:text-white cursor-pointer">Products</li>
        <li className="hover:text-white cursor-pointer">About Us</li>
        <li className="hover:text-white cursor-pointer">Cart</li>
      </ul>
    </div>

    {/* COLUMN 4 : SUPPORT */}
    <div>
      <h3 className="font-semibold text-lg mb-3">Support</h3>
      <ul className="space-y-2 text-sm text-gray-400">
        <li className="hover:text-white cursor-pointer">Customer Support</li>
        <li className="hover:text-white cursor-pointer">Warranty & Returns</li>
        <li className="hover:text-white cursor-pointer">Shipping Info</li>
        <li className="hover:text-white cursor-pointer">Privacy Policy</li>
      </ul>
    </div>

  </div>

  {/* BOTTOM BAR */}
  <div className="border-t border-gray-700 py-4 text-center text-gray-500 text-xs">
    © 2026 Techztics. All rights reserved.
  </div>
</footer>

    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);