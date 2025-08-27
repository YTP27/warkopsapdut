import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Plus } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
  stock: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const isOutOfStock = product.stock <= 0;

  return (
    <Card className={`p-4 transition-all duration-200 ${isOutOfStock ? 'opacity-50' : 'hover:shadow-md'}`}>
      <div className="aspect-square mb-3 rounded-lg overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={product.image || `https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200&h=200&fit=crop`}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="space-y-2">
        <h3 className="font-medium text-gray-900 text-sm font-poppins truncate">
          {product.name}
        </h3>
        
        <p className="text-xs text-gray-500 font-poppins">
          {product.category}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="font-semibold text-green-600 font-poppins">
            Rp {product.price.toLocaleString()}
          </span>
          
          <span className="text-xs text-gray-500 font-poppins">
            Stok: {product.stock}
          </span>
        </div>
        
        <Button
          size="sm"
          onClick={() => onAddToCart(product)}
          disabled={isOutOfStock}
          className="w-full"
        >
          <Plus className="h-4 w-4 mr-1" />
          {isOutOfStock ? 'Habis' : 'Tambah'}
        </Button>
      </div>
    </Card>
  );
}