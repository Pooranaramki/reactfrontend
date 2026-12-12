import { useState } from 'react'

const priceFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
})

function Card({ product, canManage, onEdit, onDelete }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="product-card">
      <div className="product-image">
        {product.image && !imageFailed ? (
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="image-placeholder" aria-label="Product image unavailable">
            <span aria-hidden="true">✳</span>
          </div>
        )}
        {canManage && <span className="seller-badge">Your listing</span>}
      </div>
      <div className="product-info">
        <div>
          <h2>{product.title}</h2>
          <p className="product-price">{priceFormatter.format(Number(product.price) || 0)}</p>
        </div>
        {canManage && (
          <div className="product-actions">
            <button type="button" onClick={onEdit}>Edit</button>
            <button type="button" className="delete-action" onClick={onDelete}>Remove</button>
          </div>
        )}
      </div>
    </article>
  )
}

export default Card
