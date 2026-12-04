import { useEffect, useMemo, useState } from "react";
import {
  Search, ShoppingBag, Heart, UserRound, Menu, X, Plus, Minus,
  ArrowRight, Star, Trash2, Sparkles, ShieldCheck, Truck, RotateCcw
} from "lucide-react";
import { fetchProducts } from "./lib/api";

const categories = ["All", "Electronics", "Fashion", "Home", "Beauty"];
const money = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(value || 0);

export default function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [activeProduct, setActiveProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchProducts({ category, search })
      .then((data) => { if (mounted) setProducts(data); })
      .catch(() => { if (mounted) setError("Could not reach the ShopSphere API. Start the Flask backend and refresh."); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [category, search]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  function addToCart(product) {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function changeQuantity(id, amount) {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  }

  function toggleWishlist(id) {
    setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  return (
    <div className="app-shell">
      <div className="announcement">✨ Welcome to ShopSphere — thoughtful finds, everyday value</div>
      <header className="navbar">
        <a className="brand" href="#"><span className="brand-mark"><ShoppingBag size={20}/></span>shop<span>sphere</span></a>
        <div className="search-wrap">
          <Search size={18}/>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products, categories..." aria-label="Search products"/>
          <kbd>⌘ K</kbd>
        </div>
        <nav className="nav-actions">
          <button className="icon-button account-button" aria-label="Account"><UserRound/><span>Account</span></button>
          <button className="icon-button" aria-label="Wishlist"><Heart/><span className="desktop-label">Wishlist</span><i>{wishlist.length}</i></button>
          <button className="cart-button" onClick={() => setCartOpen(true)}><ShoppingBag size={18}/> Cart <b>{cartCount}</b></button>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14}/> THE EVERYDAY EDIT</div>
            <h1>Good things.<br/><em>Great finds.</em></h1>
            <p>Discover considered essentials, fresh favorites and little upgrades that make every day better.</p>
            <a href="#shop" className="primary-button">Explore the collection <ArrowRight size={17}/></a>
            <div className="hero-proof"><span><ShieldCheck size={16}/> Secure checkout</span><span><Truck size={16}/> Easy delivery</span></div>
          </div>
          <div className="hero-art">
            <div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
            <div className="hero-sticker"><span>CURATED<br/>FOR YOU</span><Sparkles size={23}/></div>
            <div className="hero-product"><ShoppingBag size={104} strokeWidth={1}/></div>
            <div className="hero-caption">THE NEW<br/>SEASON</div>
          </div>
          <div className="hero-index">01 <span>/</span> 04</div>
        </section>

        <section className="benefits">
          <div><Truck/><span><b>Thoughtful delivery</b><small>Updates at every step</small></span></div>
          <div><ShieldCheck/><span><b>Secure shopping</b><small>Your details stay protected</small></span></div>
          <div><RotateCcw/><span><b>Easy returns</b><small>Simple support when needed</small></span></div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-top">
            <div><div className="eyebrow">THE SHOP</div><h2>Find your next <em>favorite.</em></h2><p>Useful things, lovely details, and everyday essentials.</p></div>
            <span className="result-count">{products.length} PRODUCTS</span>
          </div>
          <div className="category-row">
            <div className="category-tabs">{categories.map((item) => <button key={item} className={category === item ? "category active" : "category"} onClick={() => setCategory(item)}>{item}</button>)}</div>
            <span className="sort-label">CURATED SELECTION</span>
          </div>
          {loading && <div className="state-message">Finding good things for you…</div>}
          {error && <div className="state-message error">{error}</div>}
          {!loading && !error && products.length === 0 && <div className="state-message">No products found. Try another search.</div>}
          <div className="product-grid">
            {products.map((product, index) => (
              <article className="product-card" key={product.id}>
                <button className="product-image" onClick={() => setActiveProduct(product)} aria-label={`View ${product.name}`}>
                  <img src={product.image_url || `https://placehold.co/600x600/f1eee8/242424?text=${encodeURIComponent(product.name)}`} alt={product.name} loading="lazy"/>
                  <span className="product-number">0{index + 1}</span>
                </button>
                <button className={wishlist.includes(product.id) ? "wish-button wished" : "wish-button"} onClick={() => toggleWishlist(product.id)} aria-label="Toggle wishlist"><Heart size={17} fill={wishlist.includes(product.id) ? "currentColor" : "none"}/></button>
                <div className="product-meta"><span>{product.category}</span><span><Star size={13} fill="currentColor"/> {product.rating || "New"}</span></div>
                <button className="product-name" onClick={() => setActiveProduct(product)}>{product.name}</button>
                <div className="product-buy"><b>{money(product.price)}</b><button onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}><Plus size={17}/> Add</button></div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#"><span className="brand-mark"><ShoppingBag size={18}/></span>shop<span>sphere</span></a><p>Good things, all in one place.</p><small>© 2026 ShopSphere. Capstone project.</small></footer>

      {activeProduct && <div className="overlay" onClick={() => setActiveProduct(null)}><section className="detail-modal" onClick={(e) => e.stopPropagation()}><button className="close-button" onClick={() => setActiveProduct(null)} aria-label="Close"><X/></button><img src={activeProduct.image_url} alt={activeProduct.name}/><div><div className="eyebrow">{activeProduct.category}</div><h2>{activeProduct.name}</h2><p>{activeProduct.description}</p><h3>{money(activeProduct.price)}</h3><button className="primary-button" onClick={() => addToCart(activeProduct)}>Add to cart <ShoppingBag size={17}/></button></div></section></div>}

      {cartOpen && <div className="overlay drawer-overlay" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={(e) => e.stopPropagation()}><div className="drawer-head"><div><div className="eyebrow">YOUR SELECTION</div><h2>Shopping bag ({cartCount})</h2></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close cart"><X/></button></div>
        {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={42}/><h3>Your bag is waiting.</h3><p>Explore the collection and add something you love.</p><button className="primary-button" onClick={() => setCartOpen(false)}>Continue shopping</button></div> :
        <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><img src={item.image_url} alt={item.name}/><div className="cart-item-info"><b>{item.name}</b><span>{money(item.price)}</span><div className="quantity"><button onClick={() => changeQuantity(item.id, -1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label="Increase quantity"><Plus size={13}/></button></div></div><button className="remove-button" onClick={() => setCart((c) => c.filter((x) => x.id !== item.id))} aria-label="Remove item"><Trash2 size={16}/></button></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><small>Shipping and taxes are calculated at checkout.</small><button className="primary-button full-button" onClick={() => alert("Checkout integration is the next development phase.")}>Continue to checkout <ArrowRight size={17}/></button></div></>}
      </aside></div>}
    </div>
  );
}
