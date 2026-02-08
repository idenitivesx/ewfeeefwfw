import { Link } from 'react-router-dom';
import { imageUrl } from '../api/products';

export default function ProductCard({ product }) {
  const img = product.images?.[1] || product.images?.[0];

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        {img ? (
          <img
            src={imageUrl(img)}
            alt={product.name}
            className="h-full w-full object-contain p-4 transition group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            No image
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
          {product.brand}
        </p>
        <h3 className="font-semibold leading-tight text-gray-900 line-clamp-2">
          {product.name}
        </h3>
        <p className="mt-auto pt-2 text-lg font-bold text-gray-900">
          ${product.price.toFixed(2)}
        </p>
        {product.variants.length > 1 && (
          <p className="text-xs text-gray-500">
            {product.variants.length} variants
          </p>
        )}
      </div>
    </Link>
  );
}
