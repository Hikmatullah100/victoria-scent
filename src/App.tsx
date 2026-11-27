import React, { useEffect, useState } from 'react';
import {
  BEST_SELLING,
  BUNDLES,
  CONFIG,
  GALLERY_ALL,
  GALLERY_CATEGORIES,
  HOT_PRODUCTS,
  Product,
  REGULAR_COLLECTION,
  formatMoney,
} from './data/victoriaData';
import { ProductCard } from './components/ProductCard';

type Page = 'home' | 'gallery' | 'hot-products' | 'contact' | 'booking' | 'support';

interface CartItem {
  name: string;
  price: number;
  qty: number;
}

const FAQS = [
  {
    q: 'How can I place an order?',
    a: 'Add your products to the cart, open Booking Order, enter your delivery details and submit the order. You can also contact support through WhatsApp.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Delivery time depends on destination and your actual shipping policy. Configure your published delivery estimate before launch.',
  },
  {
    q: 'Can I change or cancel my order?',
    a: 'Contact support as soon as possible. Your final cancellation/change window should match the real Victoria Scent policy.',
  },
  {
    q: 'How do I choose the right perfume?',
    a: 'Tell support your preferred notes, occasion, season and style. We can guide you toward oud, citrus, musk, amber, vanilla and other profiles.',
  },
  {
    q: 'What if my package arrives damaged?',
    a: 'Contact support with your order reference and clear photos of the package and product. Follow your actual replacement/refund policy.',
  },
  {
    q: 'Can I request gift packaging?',
    a: 'Yes, if gift packaging is available for the selected product. Add it during checkout or request it through WhatsApp before confirmation.',
  },
];

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('vs_cart') || '[]');
    } catch {
      return [];
    }
  });
  const [galleryCat, setGalleryCat] = useState('ALL');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [modalInfo, setModalInfo] = useState<{ title: string; body: string } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('vs_cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  const navigate = (next: Page) => {
    setPage(next);
    setMenuOpen(false);
    if (next !== 'booking') setOrderRef(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (name: string, price: number) => {
    setCart((prev) => {
      const idx = prev.findIndex((x) => x.name === name);
      if (idx >= 0) {
        return prev.map((x, i) => (i === idx ? { ...x, qty: x.qty + 1 } : x));
      }
      return [...prev, { name, price, qty: 1 }];
    });
    setCartOpen(true);
  };

  const changeQty = (name: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((x) => (x.name === name ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0)
    );
  };

  const totalCount = cart.reduce((a, x) => a + x.qty, 0);
  const totalAmount = cart.reduce((a, x) => a + x.price * x.qty, 0);

  const handleCheckout = () => {
    if (!cart.length) {
      setModalInfo({ title: 'Your Cart', body: 'Your cart is empty.' });
      return;
    }
    setCartOpen(false);
    navigate('booking');
  };

  const handleQuickView = (product: Product) => {
    setModalInfo({
      title: product.name,
      body: `${product.description} Premium Victoria Scent fragrance (${formatMoney(product.price)}). Add this product to your cart to continue ordering.`,
    });
  };

  const handleOrderSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const ref = 'VS-' + Date.now().toString().slice(-7);
    setOrderRef(ref);
    setCart([]);
  };

  const filteredGallery =
    galleryCat === 'ALL'
      ? GALLERY_ALL
      : (() => {
          const matches = GALLERY_ALL.filter((p) => p.category.toUpperCase() === galleryCat);
          return matches.length ? matches : GALLERY_ALL.slice(0, 6);
        })();

  const year = new Date().getFullYear();

  return (
    <>
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container nav">
          <a
            className="logo"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigate('home');
            }}
          >
            VICTORIA SCENT<small>THE ART OF FRAGRANCE</small>
          </a>
          <nav className={`nav-links${menuOpen ? ' open' : ''}`}>
            <button
              type="button"
              className={page === 'home' ? 'active' : ''}
              onClick={() => navigate('home')}
            >
              Home
            </button>
            <button
              type="button"
              className={page === 'gallery' ? 'active' : ''}
              onClick={() => navigate('gallery')}
            >
              Gallery
            </button>
            <button
              type="button"
              className={page === 'hot-products' ? 'active' : ''}
              onClick={() => navigate('hot-products')}
            >
              Hot Products
            </button>
            <button
              type="button"
              className={page === 'contact' ? 'active' : ''}
              onClick={() => navigate('contact')}
            >
              Contact
            </button>
            <button
              type="button"
              className={page === 'booking' ? 'active' : ''}
              onClick={() => navigate('booking')}
            >
              Booking Order
            </button>
            <button
              type="button"
              className={page === 'support' ? 'active' : ''}
              onClick={() => navigate('support')}
            >
              Customer Support
            </button>
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
            >
              🛒<span className="cart-count">{totalCount}</span>
            </button>
            {page === 'home' && (
              <a
                className="gold-btn"
                href="#booking"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('booking');
                }}
              >
                Shop Now
              </a>
            )}
            <button
              type="button"
              className="menu-btn"
              aria-label="Menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <main>
        {page === 'home' && (
          <>
            <section className="hero">
              <div className="container hero-grid">
                <div className="reveal visible">
                  <div className="eyebrow">Victoria Scent · Luxury Fragrance House</div>
                  <h1>
                    The Art of <span>Signature</span> Fragrance
                  </h1>
                  <p>
                    Discover refined fragrances crafted to leave a lasting impression — from deep oud
                    and amber to fresh citrus and modern musk.
                  </p>
                  <div className="hero-buttons">
                    <a
                      className="gold-btn"
                      href="#hot-products"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('hot-products');
                      }}
                    >
                      Explore Collection
                    </a>
                    <a
                      className="ghost-btn"
                      href="#gallery"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('gallery');
                      }}
                    >
                      View Gallery
                    </a>
                  </div>
                </div>
                <div className="hero-bottle reveal visible">
                  <div className="orb" />
                  <div className="bottle" />
                </div>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <div className="section-head">
                  <div>
                    <div className="eyebrow">Featured Collection</div>
                    <h2>Hot Products</h2>
                  </div>
                  <p>
                    Our most talked-about fragrances, selected for memorable presence, elegant trails
                    and everyday confidence.
                  </p>
                </div>
                <div id="hotGrid" className="product-grid">
                  {HOT_PRODUCTS.map((product, idx) => (
                    <ProductCard
                      key={`hot-${product.name}-${idx}`}
                      product={product}
                      onAddToCart={addToCart}
                      onQuickView={handleQuickView}
                    />
                  ))}
                </div>
              </div>
            </section>

            <section className="section" style={{ paddingTop: '20px' }}>
              <div className="container">
                <div className="section-head">
                  <div>
                    <div className="eyebrow">Customer Favorites</div>
                    <h2>Best Selling</h2>
                  </div>
                  <p>Explore the scents customers return to again and again.</p>
                </div>
                <div id="bestGrid" className="product-grid">
                  {BEST_SELLING.map((product, idx) => (
                    <ProductCard
                      key={`best-${product.name}-${idx}`}
                      product={product}
                      onAddToCart={addToCart}
                      onQuickView={handleQuickView}
                    />
                  ))}
                </div>
              </div>
            </section>

            <section className="section" style={{ paddingTop: '20px' }}>
              <div className="container">
                <div className="section-head">
                  <div>
                    <div className="eyebrow">Everyday Luxury</div>
                    <h2>Regular Collection</h2>
                  </div>
                  <p>
                    Accessible signature fragrances designed for daily wear and different
                    personalities.
                  </p>
                </div>
                <div id="regularGrid" className="product-grid">
                  {REGULAR_COLLECTION.map((product, idx) => (
                    <ProductCard
                      key={`regular-${product.name}-${idx}`}
                      product={product}
                      onAddToCart={addToCart}
                      onQuickView={handleQuickView}
                    />
                  ))}
                </div>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <div className="section-head">
                  <div>
                    <div className="eyebrow">Choose Your Mood</div>
                    <h2>Fragrance Worlds</h2>
                  </div>
                </div>
                <div className="category-strip">
                  {[
                    { title: 'Summer', sub: 'Fresh · Citrus · Aquatic' },
                    { title: 'Winter', sub: 'Oud · Amber · Vanilla' },
                    { title: 'Room', sub: 'Warm · Elegant · Inviting' },
                    { title: 'Party', sub: 'Bold · Modern · Long-lasting' },
                    { title: 'Outdoor', sub: 'Fresh · Powerful · Clean' },
                  ].map((cat) => (
                    <a
                      key={cat.title}
                      className="category"
                      href="#gallery"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('gallery');
                      }}
                    >
                      <div>
                        <h3>{cat.title}</h3>
                        <p>{cat.sub}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </section>

            <section className="cta">
              <div className="container cta-box">
                <div className="eyebrow">Your Signature Awaits</div>
                <h2>Find The Fragrance That Becomes Your Signature.</h2>
                <p>
                  Need help choosing? Our support team can guide you through notes, occasions and
                  fragrance families.
                </p>
                <div className="hero-buttons" style={{ justifyContent: 'center' }}>
                  <a
                    className="gold-btn"
                    href="#gallery"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('gallery');
                    }}
                  >
                    Shop Collection
                  </a>
                  <a
                    className="ghost-btn"
                    target="_blank"
                    rel="noreferrer"
                    href={`https://wa.me/${CONFIG.whatsapp}`}
                  >
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'gallery' && (
          <>
            <section className="page-hero">
              <div className="container reveal visible">
                <div className="eyebrow">Victoria Scent Collection</div>
                <h1>Explore The World Of Fragrance</h1>
                <p>A warm, cozy and luxurious gallery for every mood, season and personality.</p>
              </div>
            </section>
            <section className="section">
              <div className="container">
                <div id="filters" className="filter-bar">
                  {GALLERY_CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`filter${galleryCat === c ? ' active' : ''}`}
                      onClick={() => setGalleryCat(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <div id="galleryGrid" className="product-grid">
                  {filteredGallery.map((product, idx) => (
                    <ProductCard
                      key={`gal-${product.name}-${idx}`}
                      product={product}
                      onAddToCart={addToCart}
                      onQuickView={handleQuickView}
                    />
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'hot-products' && (
          <>
            <section className="page-hero">
              <div className="container reveal visible">
                <div className="eyebrow">The Hot Collection</div>
                <h1>Powerful Fragrances. Made To Be Remembered.</h1>
                <p>
                  Explore premium bundles designed around oud, creed-inspired profiles, fruity
                  brightness, citrus mint freshness and wax-based fragrance experiences.
                </p>
              </div>
            </section>
            <section className="section">
              <div className="container">
                {BUNDLES.map((bundle) => (
                  <div key={bundle.id} className="bundle">
                    <div className="bundle-head">
                      <h2>{bundle.title}</h2>
                      <span>3 FRAGRANCES</span>
                    </div>
                    <div className="product-grid" id={bundle.id}>
                      {bundle.names.map((n, i) => (
                        <ProductCard
                          key={n}
                          product={{
                            name: n,
                            description:
                              'A premium bundle selection with a warm, elegant and memorable fragrance profile.',
                            category: 'Bundle',
                            price: 2599 + i * 200,
                          }}
                          onAddToCart={addToCart}
                          onQuickView={handleQuickView}
                        />
                      ))}
                    </div>
                  </div>
                ))}
                <div className="cta">
                  <div className="cta-box">
                    <div className="eyebrow">Gift Ready</div>
                    <h2>Make It A Gift Worth Remembering.</h2>
                    <p>
                      Elegant packaging, premium presentation and a fragrance selected with
                      intention.
                    </p>
                    <button
                      type="button"
                      className="gold-btn"
                      onClick={() =>
                        setModalInfo({
                          title: 'Gift Packing',
                          body: 'Gift packing added as an optional checkout choice.',
                        })
                      }
                    >
                      Add Gift Packing
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'contact' && (
          <>
            <section className="page-hero">
              <div className="container">
                <div className="eyebrow">Contact Victoria Scent</div>
                <h1>We&apos;re Here To Help.</h1>
                <p>
                  Reach us through the channel that works best for you — WhatsApp, phone, email,
                  social media or a store visit.
                </p>
              </div>
            </section>
            <section className="section">
              <div className="container">
                <div className="section-head">
                  <div>
                    <div className="eyebrow">Get In Touch</div>
                    <h2>How Can You Contact Us?</h2>
                  </div>
                </div>
                <div className="info-grid">
                  <div className="info-card">
                    <h3>WhatsApp</h3>
                    <p>Chat with our support team about products, orders and recommendations.</p>
                    <a
                      className="gold-btn"
                      target="_blank"
                      rel="noreferrer"
                      href={`https://wa.me/${CONFIG.whatsapp}`}
                    >
                      Open WhatsApp
                    </a>
                  </div>
                  <div className="info-card">
                    <h3>Phone</h3>
                    <p>Call during business hours for direct support.</p>
                    <a className="ghost-btn" href={`tel:${CONFIG.phone.replace(/\s/g, '')}`}>
                      Call Us
                    </a>
                  </div>
                  <div className="info-card">
                    <h3>Email</h3>
                    <p>For detailed questions and business enquiries.</p>
                    <a className="ghost-btn" href={`mailto:${CONFIG.email}`}>
                      Email Us
                    </a>
                  </div>
                </div>
              </div>
            </section>
            <section className="section" style={{ paddingTop: 0 }}>
              <div className="container">
                <div className="map-box">
                  <div>
                    <div className="eyebrow">Current Location</div>
                    <h3>Victoria Scent Store</h3>
                    <p style={{ color: '#aaa' }}>Lahore, Pakistan · Opening hours configurable</p>
                    <a
                      className="gold-btn"
                      href="https://www.google.com/maps/search/?api=1&query=Lahore%20Pakistan"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>
            </section>
            <section className="section" style={{ paddingTop: 0 }}>
              <div className="container">
                <div className="store-box">
                  <div>
                    <div className="eyebrow">Store Overview</div>
                    <h3>Visit Victoria Scent</h3>
                    <p style={{ color: '#aaa' }}>
                      Replace this visual placeholder with your real store exterior/interior hero
                      image.
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section className="section" style={{ paddingTop: 0 }}>
              <div className="container">
                <div className="video-box">
                  <div>
                    <div className="eyebrow">Behind The Fragrance</div>
                    <h3>How We Create Our Perfumes</h3>
                    <p style={{ color: '#aaa' }}>
                      Add your real manufacturing/mixing video here. Cover selecting notes,
                      measuring ingredients, mixing formulas, blending, resting, bottling and
                      packaging.
                    </p>
                    <button
                      type="button"
                      className="gold-btn"
                      onClick={() =>
                        setModalInfo({
                          title: 'Perfume Creation Video',
                          body: 'Replace this button with your real Victoria Scent video URL.',
                        })
                      }
                    >
                      Play Video
                    </button>
                  </div>
                </div>
              </div>
            </section>
            <section className="section" style={{ paddingTop: 0 }}>
              <div className="container">
                <div className="section-head">
                  <div>
                    <div className="eyebrow">Customer Voice</div>
                    <h2>Reviews</h2>
                  </div>
                </div>
                <div className="info-grid">
                  <div className="info-card">
                    <h3>“Beautiful packaging.”</h3>
                    <p>Sample review — replace with a verified customer review before publishing.</p>
                  </div>
                  <div className="info-card">
                    <h3>“Helpful support.”</h3>
                    <p>Sample review — replace with a verified customer review before publishing.</p>
                  </div>
                  <div className="info-card">
                    <h3>“Loved the fragrance.”</h3>
                    <p>Sample review — replace with a verified customer review before publishing.</p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'booking' && (
          <>
            <section className="page-hero">
              <div className="container">
                <div className="eyebrow">Secure Order Experience</div>
                <h1>Book Your Fragrance Order</h1>
                <p>
                  Add products to your cart, enter delivery information and submit your order for
                  confirmation.
                </p>
              </div>
            </section>
            <section className="section">
              <div className="container" id="bookingArea">
                {orderRef ? (
                  <div className="success">
                    <div className="eyebrow">Order Received</div>
                    <h2>Thank You For Choosing Victoria Scent</h2>
                    <p style={{ color: '#aaa' }}>
                      Your order reference is{' '}
                      <strong style={{ color: '#e7cc76' }}>{orderRef}</strong>. Our support team
                      can confirm delivery details on WhatsApp.
                    </p>
                    <a
                      className="gold-btn"
                      href={`https://wa.me/${CONFIG.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open WhatsApp Support
                    </a>
                  </div>
                ) : (
                  <div className="form-grid">
                    <div id="orderSummary">
                      {!cart.length ? (
                        <div className="notice">
                          Your cart is empty. Go to Hot Products or Gallery and add products first.
                        </div>
                      ) : (
                        <div className="info-card">
                          <h3>Order Summary</h3>
                          {cart.map((x) => (
                            <p
                              key={x.name}
                              style={{ display: 'flex', justifyContent: 'space-between' }}
                            >
                              <span>
                                {x.name} × {x.qty}
                              </span>
                              <strong>{formatMoney(x.price * x.qty)}</strong>
                            </p>
                          ))}
                          <hr style={{ borderColor: 'rgba(201,162,39,.15)' }} />
                          <p
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              color: '#e7cc76',
                            }}
                          >
                            <strong>Total</strong>
                            <strong>{formatMoney(totalAmount)}</strong>
                          </p>
                        </div>
                      )}
                    </div>
                    <form className="form" id="orderForm" onSubmit={handleOrderSubmit}>
                      <div className="info-card">
                        <div className="eyebrow">Customer Details</div>
                        <h3>Delivery Information</h3>
                        <div className="form-grid">
                          <div className="field">
                            <label>Full Name</label>
                            <input required name="name" />
                          </div>
                          <div className="field">
                            <label>Phone Number</label>
                            <input required name="phone" type="tel" />
                          </div>
                          <div className="field">
                            <label>WhatsApp Number</label>
                            <input name="whatsapp" type="tel" />
                          </div>
                          <div className="field">
                            <label>Email</label>
                            <input name="email" type="email" />
                          </div>
                          <div className="field">
                            <label>Town / City</label>
                            <input required name="city" />
                          </div>
                          <div className="field">
                            <label>Postal Code</label>
                            <input name="postal" />
                          </div>
                        </div>
                        <div className="field" style={{ marginTop: '16px' }}>
                          <label>Delivery Address</label>
                          <textarea required name="address" />
                        </div>
                        <div className="field" style={{ marginTop: '16px' }}>
                          <label>Special Delivery Instructions</label>
                          <textarea name="instructions" />
                        </div>
                        <div className="field" style={{ marginTop: '16px' }}>
                          <label>CNIC Number (only if genuinely required)</label>
                          <input name="cnic" inputMode="numeric" />
                          <div className="notice">
                            CNIC is sensitive personal information. Only collect it if your actual
                            business workflow requires it. Do not publish or store it in browser
                            storage.
                          </div>
                        </div>
                        <label
                          style={{
                            display: 'flex',
                            gap: '10px',
                            alignItems: 'flex-start',
                            marginTop: '15px',
                            fontSize: '12px',
                            color: '#aaa',
                          }}
                        >
                          <input type="checkbox" required /> I agree that my order information may
                          be used to process delivery and customer support.
                        </label>
                        <button type="submit" className="gold-btn" style={{ marginTop: '20px' }}>
                          Confirm Order
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </section>
            <section className="section" style={{ paddingTop: 0 }}>
              <div className="container">
                <div className="section-head">
                  <div>
                    <div className="eyebrow">Delivery Experience</div>
                    <h2>Loved For Delivery &amp; Packaging</h2>
                  </div>
                </div>
                <div className="info-grid">
                  <div className="info-card">
                    <h3>Secure Packaging</h3>
                    <p>Sample review — replace with a verified customer review.</p>
                  </div>
                  <div className="info-card">
                    <h3>Careful Delivery</h3>
                    <p>Sample review — replace with a verified customer review.</p>
                  </div>
                  <div className="info-card">
                    <h3>Great Presentation</h3>
                    <p>Sample review — replace with a verified customer review.</p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'support' && (
          <>
            <section className="page-hero">
              <div className="container">
                <div className="eyebrow">Victoria Scent Support</div>
                <h1>We&apos;re Here Whenever You Need Us.</h1>
                <p>
                  Get help with fragrance selection, orders, delivery, damaged packages and gift
                  requests.
                </p>
                <div style={{ marginTop: '25px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <a
                    className="gold-btn"
                    target="_blank"
                    rel="noreferrer"
                    href={`https://wa.me/${CONFIG.whatsapp}`}
                  >
                    WhatsApp Support
                  </a>
                  <a className="ghost-btn" href={`tel:${CONFIG.phone.replace(/\s/g, '')}`}>
                    Call Support
                  </a>
                </div>
              </div>
            </section>
            <section className="section">
              <div className="container">
                <div className="info-grid">
                  <div className="info-card">
                    <div className="eyebrow">WhatsApp</div>
                    <h3>Support Number</h3>
                    <p>
                      Replace the configured demo number in <code>js/app.js</code> with your real
                      Victoria Scent support number.
                    </p>
                    <a
                      className="gold-btn"
                      target="_blank"
                      rel="noreferrer"
                      href={`https://wa.me/${CONFIG.whatsapp}`}
                    >
                      Chat Now
                    </a>
                  </div>
                  <div className="info-card">
                    <div className="eyebrow">Email</div>
                    <h3>Support Email</h3>
                    <p>
                      Use email for detailed questions, business enquiries and order documentation.
                    </p>
                    <a className="ghost-btn" href={`mailto:${CONFIG.email}`}>
                      Email Support
                    </a>
                  </div>
                  <div className="info-card">
                    <div className="eyebrow">Phone</div>
                    <h3>Direct Support</h3>
                    <p>Call during your published business hours.</p>
                    <a className="ghost-btn" href={`tel:${CONFIG.phone.replace(/\s/g, '')}`}>
                      Call Us
                    </a>
                  </div>
                </div>
              </div>
            </section>
            <section className="section" style={{ paddingTop: 0 }}>
              <div className="container">
                <div className="section-head">
                  <div>
                    <div className="eyebrow">Frequently Asked Questions</div>
                    <h2>Common Questions</h2>
                  </div>
                </div>
                <div className="faq">
                  {FAQS.map((item, idx) => (
                    <div
                      key={item.q}
                      className={`faq-item${openFaqIdx === idx ? ' open' : ''}`}
                    >
                      <button
                        type="button"
                        className="faq-q"
                        onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                      >
                        {item.q}
                        <span>{openFaqIdx === idx ? '−' : '+'}</span>
                      </button>
                      <div className="faq-a">{item.a}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <a
              className="logo"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigate('home');
              }}
            >
              VICTORIA SCENT<small>THE ART OF FRAGRANCE</small>
            </a>
            <p>
              Premium fragrances crafted for memorable moments, signature style and everyday
              confidence.
            </p>
          </div>
          <div>
            <h4>Navigation</h4>
            <button type="button" onClick={() => navigate('home')}>
              Home
            </button>
            <br />
            <button type="button" onClick={() => navigate('gallery')}>
              Gallery
            </button>
            <br />
            <button type="button" onClick={() => navigate('hot-products')}>
              Hot Products
            </button>
            <br />
            <button type="button" onClick={() => navigate('contact')}>
              Contact
            </button>
          </div>
          <div>
            <h4>Customer</h4>
            <button type="button" onClick={() => navigate('booking')}>
              Booking Order
            </button>
            <br />
            <button type="button" onClick={() => navigate('support')}>
              Customer Support
            </button>
            <br />
            <a href="#shipping" onClick={(e) => e.preventDefault()}>
              Shipping Policy
            </a>
            <br />
            <a href="#returns" onClick={(e) => e.preventDefault()}>
              Return Policy
            </a>
          </div>
          <div>
            <h4>Stay Connected</h4>
            <p>Need help choosing your fragrance?</p>
            <a
              className="gold-btn"
              target="_blank"
              rel="noreferrer"
              href={`https://wa.me/${CONFIG.whatsapp}`}
            >
              WhatsApp Business
            </a>
            <div className="socials" style={{ marginTop: '18px' }}>
              <a href={CONFIG.social.facebook} aria-label="Facebook">
                f
              </a>
              <a href={CONFIG.social.instagram} aria-label="Instagram">
                ◎
              </a>
              <a href={CONFIG.social.tiktok} aria-label="TikTok">
                ♪
              </a>
              <a href={CONFIG.social.twitter} aria-label="Twitter">
                𝕏
              </a>
              <a href={CONFIG.social.linkedin} aria-label="LinkedIn">
                in
              </a>
            </div>
          </div>
        </div>
        <div className="container copyright">
          <span>© {year} Victoria Scent. All Rights Reserved.</span>
          <span>Luxury fragrance · Pakistan</span>
        </div>
      </footer>

      <aside className={`cart-drawer${cartOpen ? ' open' : ''}`} id="cartDrawer">
        <div className="cart-head">
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '30px', margin: 0 }}>
            Your Cart
          </h3>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>
        <div id="cartItems" className="cart-items">
          {!cart.length ? (
            <div className="notice">
              Your cart is empty. Explore the collection and add your favorite fragrance.
            </div>
          ) : (
            cart.map((x) => (
              <div key={x.name} className="cart-item">
                <div className="thumb" />
                <div style={{ flex: 1 }}>
                  <h4>{x.name}</h4>
                  <p>
                    {formatMoney(x.price)} × {x.qty}
                  </p>
                  <div style={{ display: 'flex', gap: '6px', marginTop: '9px' }}>
                    <button
                      type="button"
                      className="ghost-btn"
                      onClick={() => changeQty(x.name, -1)}
                    >
                      −
                    </button>
                    <button
                      type="button"
                      className="ghost-btn"
                      onClick={() => changeQty(x.name, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="cart-foot">
          <div className="total">
            <span>Total</span>
            <span id="cartTotal">{formatMoney(totalAmount)}</span>
          </div>
          <button
            type="button"
            className="gold-btn"
            style={{ width: '100%' }}
            onClick={handleCheckout}
          >
            Proceed to Order
          </button>
        </div>
      </aside>

      {modalInfo && (
        <div className="vs-modal-backdrop" onClick={() => setModalInfo(null)}>
          <div className="vs-modal" onClick={(e) => e.stopPropagation()}>
            <div className="eyebrow">Victoria Scent</div>
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '32px',
                margin: '0 0 10px',
              }}
            >
              {modalInfo.title}
            </h3>
            <p style={{ color: '#aaa', fontSize: '14px', lineHeight: 1.7, margin: '0 0 20px' }}>
              {modalInfo.body}
            </p>
            <button
              type="button"
              className="gold-btn"
              onClick={() => setModalInfo(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
