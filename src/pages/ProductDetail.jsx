import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProducts, imageUrl } from '../api/products';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetchProducts()
      .then((products) => {
        const found = products.find((p) => p.slug === slug);
        if (found) {
          setProduct(found);
          setSelectedVariant(found.variants[0] || null);
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAdd = () => {
    if (!product || !selectedVariant) return;
    addItem(product, selectedVariant);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-gray-900" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <p className="text-lg font-semibold text-gray-600">Product not found</p>
        <Link to="/" className="text-sm text-blue-600 underline">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-500">
        <Link to="/" className="hover:text-gray-900">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Images */}
        <div>
          <div className="aspect-square overflow-hidden rounded-xl border border-gray-200 bg-white">
            {product.images?.length > 0 ? (
              <img
                src={imageUrl(product.images[activeImage] || product.images[0])}
                alt={product.name}
                className="h-full w-full object-contain p-6"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-gray-400">
                No image available
              </div>
            )}
          </div>
          {product.images?.length > 1 && (
            <div className="mt-3 flex gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`h-16 w-16 overflow-hidden rounded-lg border-2 bg-white p-1 transition ${
                    activeImage === idx
                      ? 'border-gray-900'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img
                    src={imageUrl(img)}
                    alt=""
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
            {product.brand}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
            {product.name}
          </h1>
          <p className="mt-1 text-sm text-gray-500">{product.category}</p>

          <p className="mt-4 text-3xl font-bold text-gray-900">
            ${(selectedVariant?.price ?? product.price).toFixed(2)}
          </p>

          {/* Pricing tiers */}
          {product.pricingTiers?.length > 1 && (
            <div className="mt-3">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Bulk Pricing
              </p>
              <div className="mt-1 flex flex-wrap gap-2">
                {product.pricingTiers.map((tier, idx) => (
                  <span
                    key={idx}
                    className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-700"
                  >
                    {tier.minQuantity}+ @ ${tier.price.toFixed(2)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Variants */}
          {product.variants.length > 1 && (
            <div className="mt-6">
              <p className="mb-2 text-sm font-medium text-gray-700">Variant</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                      selectedVariant?.id === v.id
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : 'border-gray-300 text-gray-700 hover:border-gray-500'
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to cart */}
          <button
            onClick={handleAdd}
            disabled={!selectedVariant}
            className={`mt-8 w-full rounded-xl py-3 text-center text-sm font-semibold transition sm:w-auto sm:px-12 ${
              added
                ? 'bg-green-600 text-white'
                : 'bg-gray-900 text-white hover:bg-gray-700'
            } disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {added ? 'Added to Cart!' : 'Add to Cart'}
          </button>

          {/* Description */}
          {product.description && (
            <div className="mt-8 border-t border-gray-200 pt-6">
              <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-gray-500">
                Description
              </h2>
              <div
                className="prose prose-sm max-w-none text-gray-600"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
