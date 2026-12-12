import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ApiError, api } from './api'
import { useAuth } from './useAuth'
import Card from './Card'

const emptyProduct = { title: '', price: '', image: '' }

function Products() {
  const { token, user, signOut } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(Boolean(token))
  const [refreshKey, setRefreshKey] = useState(0)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [form, setForm] = useState(emptyProduct)

  useEffect(() => {
    if (!token) return undefined

    let active = true
    api.getProducts(token)
      .then((result) => {
        if (active) {
          setProducts(Array.isArray(result) ? result : [])
          setError('')
        }
      })
      .catch((requestError) => {
        if (!active) return
        if (requestError instanceof ApiError && requestError.status === 401) {
          signOut()
        }
        setError(requestError.message || 'We could not load the products. Please try again.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [refreshKey, signOut, token])

  function startEditing(product) {
    setEditingProduct(product)
    setForm({
      title: product.title,
      price: String(product.price),
      image: product.image,
    })
    setFormError('')
    setNotice('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEditing() {
    setEditingProduct(null)
    setForm(emptyProduct)
    setFormError('')
  }

  async function saveProduct(event) {
    event.preventDefault()
    setFormError('')
    setNotice('')

    const price = Number(form.price)
    if (!Number.isFinite(price) || price < 0) {
      setFormError('Enter a valid price of 0 or more.')
      return
    }

    const productDetails = {
      title: form.title.trim(),
      price,
      image: form.image.trim(),
    }
    if (!productDetails.title || !productDetails.image) {
      setFormError('Add a title and an image URL to continue.')
      return
    }

    setSaving(true)
    try {
      if (editingProduct) {
        await api.updateProduct(token, editingProduct._id, productDetails)
        setNotice('Your product has been updated.')
      } else {
        await api.createProduct(token, productDetails)
        setNotice('Your product is now in the shop.')
      }
      cancelEditing()
      setLoading(true)
      setRefreshKey((current) => current + 1)
    } catch (requestError) {
      setFormError(requestError.message || 'We could not save this product. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  async function removeProduct(product) {
    if (!window.confirm(`Remove "${product.title}" from the shop?`)) return

    setNotice('')
    setError('')
    try {
      await api.deleteProduct(token, product._id)
      setProducts((current) => current.filter((item) => item._id !== product._id))
      setNotice('The product has been removed.')
    } catch (requestError) {
      setError(requestError.message || 'We could not remove this product. Please try again.')
    }
  }

  if (!token) {
    return (
      <section className="access-panel">
        <span className="access-icon" aria-hidden="true">✳</span>
        <span className="eyebrow">The shop is just ahead</span>
        <h1>Come on in.</h1>
        <p>Sign in to browse the collection, or create an account to find your next favorite thing.</p>
        <div className="hero-actions">
          <Link className="button button-dark" to="/support">Sign in</Link>
          <Link className="text-link" to="/register">Create an account <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    )
  }

  const canSell = user?.role === 'seller' || user?.role === 'admin'

  return (
    <section className="shop-page">
      <div className="shop-heading">
        <div>
          <span className="eyebrow">Made by independent sellers</span>
          <h1>The little <em>shop.</em></h1>
          <p>Take a look around. There might be something just right for you.</p>
        </div>
        {canSell && (
          <button
            className="button button-dark"
            onClick={() => {
              cancelEditing()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            + Add a product
          </button>
        )}
      </div>

      {canSell && (
        <form className="product-form" onSubmit={saveProduct}>
          <div className="form-heading">
            <div>
              <span className="eyebrow">{editingProduct ? 'Your listing' : 'For the shop'}</span>
              <h2>{editingProduct ? 'Edit your product' : 'Add something lovely'}</h2>
            </div>
            {editingProduct && (
              <button className="text-button" type="button" onClick={cancelEditing}>Cancel</button>
            )}
          </div>
          <div className="product-form-fields">
            <label>
              Product name
              <input
                maxLength="200"
                required
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                placeholder="e.g. Hand-thrown ceramic mug"
              />
            </label>
            <label>
              Price (₹)
              <input
                type="number"
                min="0"
                step="0.01"
                required
                value={form.price}
                onChange={(event) => setForm({ ...form, price: event.target.value })}
                placeholder="0.00"
              />
            </label>
            <label className="image-field">
              Image URL
              <input
                type="url"
                required
                maxLength="2048"
                value={form.image}
                onChange={(event) => setForm({ ...form, image: event.target.value })}
                placeholder="https://..."
              />
            </label>
          </div>
          {formError && <p className="form-message form-message-error" role="alert">{formError}</p>}
          <button className="button button-dark" type="submit" disabled={saving}>
            {saving ? 'Saving…' : editingProduct ? 'Save changes' : 'Add to the shop'}
          </button>
        </form>
      )}

      {notice && <p className="form-message form-message-success" role="status">{notice}</p>}
      {error && <p className="form-message form-message-error" role="alert">{error}</p>}

      {loading ? (
        <div className="loading-state"><span className="loading-spinner" />Finding the good stuff…</div>
      ) : products.length > 0 ? (
        <>
          <div className="collection-meta"><span>{products.length} {products.length === 1 ? 'find' : 'finds'}</span><span>Thoughtfully listed</span></div>
          <div className="product-grid">
            {products.map((product) => {
              const isOwner = user?.role === 'admin'
                || String(product.sellerId) === String(user?.id)
              return (
                <Card
                  key={product._id}
                  product={product}
                  canManage={canSell && isOwner}
                  onEdit={() => startEditing(product)}
                  onDelete={() => removeProduct(product)}
                />
              )
            })}
          </div>
        </>
      ) : !error ? (
        <div className="empty-state">
          <span aria-hidden="true">✳</span>
          <h2>A little room for something new.</h2>
          <p>{canSell ? 'Add your first product and it will find a home here.' : 'There are no products in the shop just yet. Check back soon.'}</p>
        </div>
      ) : null}
    </section>
  )
}

export default Products
