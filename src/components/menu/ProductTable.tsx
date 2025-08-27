import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../ui/table';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '../ui/dropdown-menu';
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  AlertTriangle,
  Filter
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description?: string;
  stock: number;
  image?: string;
}

interface ProductTableProps {
  products: Product[];
  categories: string[];
  onAddProduct: () => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  loading?: boolean;
}

export default function ProductTable({
  products,
  categories,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  loading = false
}: ProductTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = (products || []).filter(product => {
    // Add null checks for all string operations
    const name = product?.name || '';
    const category = product?.category || '';
    
    const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 font-poppins">
              Manajemen Menu
            </h1>
            <p className="text-gray-600 font-poppins text-sm md:text-base">
              Kelola produk dan kategori menu warung kopi
            </p>
          </div>
          <Button onClick={onAddProduct} className="font-poppins w-full sm:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Tambah Produk
          </Button>
        </div>

        {/* Mobile Filters Toggle */}
        <div className="md:hidden">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="w-full font-poppins"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filter & Cari
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className={`p-4 ${showFilters || 'hidden md:block'}`}>
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Cari produk..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 font-poppins"
            />
          </div>
          
          {/* Category Filters */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700 font-poppins">Kategori:</p>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('all')}
                className="font-poppins"
              >
                Semua
              </Button>
              {(categories || []).map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="font-poppins"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Desktop Table */}
      <Card className="hidden md:block">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-poppins">Produk</TableHead>
                <TableHead className="font-poppins">Kategori</TableHead>
                <TableHead className="font-poppins">Harga</TableHead>
                <TableHead className="font-poppins">Stok</TableHead>
                <TableHead className="font-poppins">Status</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 font-poppins">
                    Memuat data produk...
                  </TableCell>
                </TableRow>
              ) : filteredProducts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 font-poppins text-gray-500">
                    {searchTerm || selectedCategory !== 'all' 
                      ? 'Produk tidak ditemukan' 
                      : 'Belum ada produk tersedia'}
                  </TableCell>
                </TableRow>
              ) : (
                filteredProducts.map(product => (
                  <TableRow key={product?.id || Math.random()}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                          <ImageWithFallback
                            src={product?.image || `https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=100&h=100&fit=crop`}
                            alt={product?.name || 'Product'}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 font-poppins">
                            {product?.name || 'Unnamed Product'}
                          </p>
                          {product?.description && (
                            <p className="text-sm text-gray-500 font-poppins truncate max-w-xs">
                              {product.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-poppins">
                        {product?.category || 'No Category'}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-poppins">
                      Rp {(product?.price || 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-poppins">
                      {product?.stock || 0}
                    </TableCell>
                    <TableCell>
                      {(product?.stock || 0) <= 5 ? (
                        <Badge variant="destructive" className="font-poppins">
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Stok Rendah
                        </Badge>
                      ) : (
                        <Badge variant="default" className="bg-green-600 font-poppins">
                          Tersedia
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onEditProduct(product)} className="font-poppins">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => onDeleteProduct(product?.id)}
                            className="text-red-600 font-poppins"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Hapus
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Mobile Card Layout */}
      <div className="md:hidden space-y-3">
        {loading ? (
          <Card className="p-4">
            <div className="text-center py-8 font-poppins">
              Memuat data produk...
            </div>
          </Card>
        ) : filteredProducts.length === 0 ? (
          <Card className="p-4">
            <div className="text-center py-8 font-poppins text-gray-500">
              {searchTerm || selectedCategory !== 'all' 
                ? 'Produk tidak ditemukan' 
                : 'Belum ada produk tersedia'}
            </div>
          </Card>
        ) : (
          filteredProducts.map(product => (
            <Card key={product?.id || Math.random()} className="p-4">
              <div className="flex items-start space-x-3">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                  <ImageWithFallback
                    src={product?.image || `https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=100&h=100&fit=crop`}
                    alt={product?.name || 'Product'}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-900 font-poppins truncate">
                      {product?.name || 'Unnamed Product'}
                    </h3>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 flex-shrink-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEditProduct(product)} className="font-poppins">
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => onDeleteProduct(product?.id)}
                          className="text-red-600 font-poppins"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  
                  {product?.description && (
                    <p className="text-sm text-gray-500 font-poppins mb-2 line-clamp-2">
                      {product.description}
                    </p>
                  )}
                  
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="font-poppins text-xs">
                      {product?.category || 'No Category'}
                    </Badge>
                    <span className="font-medium text-gray-900 font-poppins">
                      Rp {(product?.price || 0).toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 font-poppins">
                      Stok: {product?.stock || 0}
                    </span>
                    {(product?.stock || 0) <= 5 ? (
                      <Badge variant="destructive" className="font-poppins text-xs">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        Stok Rendah
                      </Badge>
                    ) : (
                      <Badge variant="default" className="bg-green-600 font-poppins text-xs">
                        Tersedia
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}