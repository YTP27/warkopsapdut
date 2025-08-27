import { Button } from '../ui/button';
import { Minus, Plus, Trash2 } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
}

interface CartItemProps {
  item: CartItem;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
}

export default function CartItem({ item, onUpdateQuantity, onRemoveItem }: CartItemProps) {
  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="flex-1">
        <h4 className="font-medium text-gray-900 text-sm font-poppins">
          {item.name}
        </h4>
        <p className="text-xs text-gray-500 font-poppins">
          {item.category}
        </p>
        <p className="text-sm font-semibold text-green-600 font-poppins">
          Rp {item.price.toLocaleString()}
        </p>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
          className="h-8 w-8 p-0"
        >
          <Minus className="h-3 w-3" />
        </Button>
        
        <span className="w-8 text-center font-medium font-poppins">
          {item.quantity}
        </span>
        
        <Button
          size="sm"
          variant="outline"
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="h-8 w-8 p-0"
        >
          <Plus className="h-3 w-3" />
        </Button>
        
        <Button
          size="sm"
          variant="destructive"
          onClick={() => onRemoveItem(item.id)}
          className="h-8 w-8 p-0 ml-2"
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}