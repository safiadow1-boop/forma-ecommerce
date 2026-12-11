import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Search, ShoppingBag, Plus, Minus, X, Menu, UserRound, Check, Sparkles } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const money = (n) => `KSh ${Number(n).toLocaleString("en-KE")}`;

export default function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("forma-cart") || "[]"));
  const [drawer, setDrawer] = useState(false);
  const [selected, setSelected] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("forma-user") || "null"));
  const [token, setToken] = useState(() => localStorage.getItem("forma-token") || "");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/products`)
      .then(r => { if (!r.ok) throw new Error("Could not load products"); return r.json(); })
      .then(setProducts)
      .catch(() => setNotice("Connect the backend and seed demo products to load the store."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { localStorage.setItem("forma-cart", JSON.stringify(cart)); }, [cart]);
  const categories = ["All", ...new Set(products.map(p => p.category))];
  const filtered = useMemo(() => products.filter(p =>
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  ), [products, category, search]);
  const count = cart.reduce((s, item) => s + item.quantity, 0);
  const total = cart.reduce((s, item) => s + item.price * item.quantity, 0);

  function add(product) {
    setCart(old => {
      const found = old.find(i => i._id === product._id);
      return found ? old.map(i => i._id === product._id ? { ...i, quantity: Math.min(i.quantity + 1, product.stock) } : i)
        : [...old, { ...product, quantity: 1 }];
    });
    setNotice(`${product.name} added to your bag`);
    setTimeout(() => setNotice(""), 2400);
  }
  function changeQty(id, amount) {
    setCart(old => old.map(i => i._id === id ? { ...i, quantity: i.quantity + amount } : i).filter(i => i.quantity > 0));
  }
  async function submitAuth(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch(`${API}/auth/${authMode === "login" ? "login" : "register"}`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setToken(data.token); setUser(data.user);
      localStorage.setItem("forma-token", data.token); localStorage.setItem("forma-user", JSON.stringify(data.user));
      setAuthOpen(false); setNotice(`Welcome, ${data.user.name}`);
    } catch (err) { setNotice(err.message); }
  }
  async function checkout() {
    if (!token) { setDrawer(false); setAuthOpen(true); setAuthMode("login"); setNotice("Sign in to place your order."); return; }
    const shippingAddress = { fullName: user.name, phone: "", address: "Add delivery details after checkout integration", city: "Nairobi" };
    try {
      const res = await fetch(`${API}/orders`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ items: cart.map(i => ({ product: i._id, quantity: i.quantity })), shippingAddress }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setCart([]); setDrawer(false); setNotice(`Order placed! Reference: ${data._id.slice(-7).toUpperCase()}`);
    } catch (err) { setNotice(err.message); }
  }
  function signOut() {
    setUser(null); setToken(""); localStorage.removeItem("forma-user"); localStorage.removeItem("forma-token");
    setNotice("You have signed out.");
  }

  return <div className="app">
    <div className="announcement">A little more thoughtful. A little more you. <span>Free delivery on orders over KSh 8,000</span></div>
    <header className="header">
      <button className="icon-btn mobile-menu" aria-label="Menu"><Menu /></button>
      <a className="logo" href="#">forma<span>.</span></a>
      <nav><a href="#shop">Shop all</a><a href="#story">Our philosophy</a><a href="#footer">Contact</a></nav>
      <div className="header-actions">
        <button className="icon-btn account" onClick={() => user ? signOut() : setAuthOpen(true)} aria-label="Account"><UserRound size={19}/><span>{user ? "Sign out" : "Account"}</span></button>
        <button className="bag-btn" onClick={() => setDrawer(true)}><ShoppingBag size={18}/> <span>Bag</span><b>{count}</b></button>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14}/> THE EVERYDAY EDITION</div>
          <h1>Good things.<br/><em>Chosen well.</em></h1>
          <p>Thoughtful pieces for the way you live, work and unwind. Less noise, more of what matters.</p>
          <a className="primary-btn" href="#shop">Explore the collection <ArrowRight size={17}/></a>
          <div className="hero-note"><span className="tiny-line"/> CONSIDERED DESIGN · EVERYDAY VALUE</div>
        </div>
        <div className="hero-image"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1500" alt="Carefully curated fashion and lifestyle essentials"/><div className="image-caption">THE ART OF EVERYDAY</div></div>
        <div className="hero-index">01 — 03</div>
      </section>

      <section className="benefits">
        <div><span>01</span><p>Curated with care</p></div><div><span>02</span><p>Made for everyday</p></div><div><span>03</span><p>Delivery across Kenya</p></div>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-top"><div><div className="eyebrow">THE COLLECTION</div><h2>Find your <em>everyday.</em></h2></div><div className="search-wrap"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search the collection"/></div></div>
        <div className="filter-row">{categories.map(c => <button key={c} className={category === c ? "filter active" : "filter"} onClick={() => setCategory(c)}>{c}</button>)}</div>
        {loading ? <div className="empty-state">Preparing the collection…</div> : filtered.length ? <div className="product-grid">{filtered.map((p, index) =>
          <article className="product-card" key={p._id}>
            <button className="product-image" onClick={() => setSelected(p)}><img src={p.image} alt={p.name}/><span className="quick-view">Quick view <ArrowRight size={14}/></span>{p.featured && <span className="tag">CURATED PICK</span>}</button>
            <div className="product-meta"><div><span className="product-category">{p.category}</span><h3>{p.name}</h3></div><strong>{money(p.price)}</strong></div>
            <button className="add-btn" onClick={() => add(p)}>Add to bag <Plus size={15}/></button>
          </article>
        )}</div> : <div className="empty-state">{notice || "No products found. Try another search."}</div>}
      </section>

      <section className="story" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200" alt="Minimal modern retail space"/></div><div className="story-copy"><div className="eyebrow">A DIFFERENT KIND OF STORE</div><h2>Buy less.<br/><em>Love it longer.</em></h2><p>We believe the best things earn their place in your everyday. Forma brings together useful, beautiful essentials without the endless scroll.</p><a href="#shop">Get to know the collection <ArrowRight size={16}/></a></div></section>
    </main>

    <footer id="footer"><a className="logo" href="#">forma<span>.</span></a><p>Everyday, considered.</p><span>© 2026 Forma Studio. Built with care.</span></footer>

    {notice && <div className="toast"><Check size={16}/>{notice}<button onClick={() => setNotice("")}><X size={14}/></button></div>}

    {drawer && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setDrawer(false)}><aside className="drawer"><div className="drawer-head"><div><div className="eyebrow">YOUR SELECTION</div><h2>Your bag <span>({count})</span></h2></div><button className="icon-btn" onClick={() => setDrawer(false)}><X/></button></div>
      {cart.length ? <><div className="cart-items">{cart.map(i => <div className="cart-item" key={i._id}><img src={i.image} alt={i.name}/><div className="cart-info"><h3>{i.name}</h3><p>{money(i.price)}</p><div className="qty"><button onClick={() => changeQty(i._id, -1)}><Minus size={13}/></button><span>{i.quantity}</span><button onClick={() => changeQty(i._id, 1)}><Plus size={13}/></button></div></div><button className="remove" onClick={() => setCart(old => old.filter(x => x._id !== i._id))}><X size={15}/></button></div>)}</div><div className="cart-bottom"><div className="subtotal"><span>Subtotal</span><strong>{money(total)}</strong></div><p>Delivery calculated separately. Checkout currently creates an order without taking payment.</p><button className="primary-btn full" onClick={checkout}>Place order <ArrowRight size={17}/></button></div></> : <div className="empty-bag"><ShoppingBag size={34}/><h3>Your bag is taking a break.</h3><p>Find something lovely for your everyday.</p><button className="primary-btn" onClick={() => setDrawer(false)}>Continue shopping</button></div>}
    </aside></div>}

    {selected && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setSelected(null)}><div className="quick-modal"><button className="modal-close icon-btn" onClick={() => setSelected(null)}><X/></button><img src={selected.image} alt={selected.name}/><div className="quick-detail"><div className="eyebrow">{selected.category}</div><h2>{selected.name}</h2><strong>{money(selected.price)}</strong><p>{selected.description}</p><p className="stock">{selected.stock > 0 ? `${selected.stock} available` : "Out of stock"}</p><button className="primary-btn full" disabled={selected.stock < 1} onClick={() => {add(selected);setSelected(null)}}>Add to bag <Plus size={16}/></button></div></div></div>}

    {authOpen && <div className="overlay"><form className="auth-modal" onSubmit={submitAuth}><button type="button" className="modal-close icon-btn" onClick={() => setAuthOpen(false)}><X/></button><div className="eyebrow">WELCOME TO FORMA</div><h2>{authMode === "login" ? "Good to see you." : "Create your account."}</h2>{authMode === "register" && <input name="name" placeholder="Your name" required/>}<input name="email" type="email" placeholder="Email address" required/><input name="password" type="password" placeholder="Password (8+ characters)" minLength="8" required/><button className="primary-btn full">{authMode === "login" ? "Sign in" : "Create account"} <ArrowRight size={16}/></button><p>{authMode === "login" ? "New around here?" : "Already have an account?"} <button type="button" className="text-btn" onClick={() => setAuthMode(authMode === "login" ? "register" : "login")}>{authMode === "login" ? "Create an account" : "Sign in"}</button></p></form></div>}
  </div>;
}
