import { Product, formatMoney } from '../data/victoriaData';

interface ProductCardProps {
  product: Product;
  onAddToCart: (name: string, price: number) => void;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onQuickView }: ProductCardProps) {
  return (
    <article className="product-card reveal visible">
      <div className="product-img">
        <div className="mini-bottle" />
      </div>
      <div className="product-info">
        <div className="eyebrow">{product.category}</div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="meta">
          <span className="price">{formatMoney(product.price)}</span>
          <span style={{ color: '#888', fontSize: '11px' }}>In stock</span>
        </div>
        <div className="card-actions">
          <button
            type="button"
            className="gold-btn"
            onClick={() => onAddToCart(product.name, product.price)}
          >
            Add to cart
          </button>
          <button
            type="button"
            className="ghost-btn"
            onClick={() => onQuickView(product)}
          >
            View
          </button>
        </div>
      </div>
    </article>
  );
}
