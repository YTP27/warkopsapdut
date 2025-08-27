import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { 
  ShoppingCart, 
  Search, 
  RefreshCw, 
  Receipt,
  AlertCircle,
  X,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

import ProductCard from './ProductCard';
import CartItem from './CartItem';
import PaymentModal from './PaymentModal';
import { usePOS } from './hooks/usePOS';

export default function POS() {
  const {
    products,
    categories,
    cartItems,
    selectedCategory,
    loading,
    error,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getTotalAmount,
    processPayment,
    setSelectedCategory,
    refetch
  } = usePOS();

  const [searchTerm, setSearchTerm] = useState('');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePayment = async (paymentData: any) => {
    try {
      await processPayment(paymentData);
      setIsPaymentModalOpen(false);
      setIsCartOpen(false);
      alert('Pembayaran berhasil!');
    } catch (err) {
      alert('Gagal memproses pembayaran: ' + err);
    }
  };

  if (loading) {
    return (
      <div className="p-4 md:p-6 space-y-6 bg-gray-50 min-h-screen font-poppins">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto text-amber-600 mb-4" />
            <p className="text-gray-600">Memuat data produk...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 md:p-6 space-y-6 bg-gray-50 min-h-screen font-poppins">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <AlertCircle className="h-8 w-8 mx-auto text-red-600 mb-4" />
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={refetch} variant="outline">
              Coba Lagi
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-gray-50 min-h-screen">
      {/* Desktop Layout */}
      <div className="hidden md:flex h-screen">
        {/* Left Panel - Products */}
        <div className="flex-1 p-6 overflow-y-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2 font-poppins">
              POS (Kasir)
            </h1>
            <p className="text-gray-600 font-poppins">
              Pilih produk dan kelola transaksi penjualan
            </p>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Cari produk..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 font-poppins"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
              className="font-poppins"
            >
              Semua
            </Button>
            {categories.map(category => (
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

          {/* Products Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 font-poppins">
                {searchTerm ? 'Produk tidak ditemukan' : 'Belum ada produk tersedia'}
              </p>
            </div>
          )}
        </div>

        {/* Right Panel - Cart */}
        <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
          {/* Cart Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-gray-900 font-poppins">
                Keranjang
              </h2>
              <Badge variant="secondary" className="font-poppins">
                {cartItems.length} item
              </Badge>
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 p-4 overflow-y-auto">
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 font-poppins">
                  Keranjang masih kosong
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {cartItems.map(item => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemoveItem={removeFromCart}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {cartItems.length > 0 && (
            <div className="p-4 border-t border-gray-200 space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg font-poppins">Total:</span>
                <span className="font-bold text-xl text-green-600 font-poppins">
                  Rp {getTotalAmount().toLocaleString()}
                </span>
              </div>
              
              <div className="space-y-2">
                <Button
                  onClick={() => setIsPaymentModalOpen(true)}
                  className="w-full font-poppins"
                  size="lg"
                >
                  <Receipt className="h-4 w-4 mr-2" />
                  Bayar
                </Button>
                
                <Button
                  onClick={clearCart}
                  variant="outline"
                  className="w-full font-poppins"
                >
                  Kosongkan Keranjang
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden">
        {/* Header */}
        <div className="bg-white p-4 border-b border-gray-200 pt-16">
          <h1 className="text-xl font-semibold text-gray-900 mb-2 font-poppins">
            POS (Kasir)
          </h1>
          
          {/* Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Cari produk..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 font-poppins"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
              className="font-poppins whitespace-nowrap"
            >
              Semua
            </Button>
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="font-poppins whitespace-nowrap"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="p-4 pb-24">
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 font-poppins">
                {searchTerm ? 'Produk tidak ditemukan' : 'Belum ada produk tersedia'}
              </p>
            </div>
          )}
        </div>

        {/* Mobile Cart Bottom Sheet */}
        {cartItems.length > 0 && (
          <>
            {/* Cart Toggle Button */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-30">
              <Button
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="w-full font-poppins flex items-center justify-between"
                size="lg"
              >
                <div className="flex items-center">
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  <span>Keranjang ({cartItems.length})</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-2">Rp {getTotalAmount().toLocaleString()}</span>
                  {isCartOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
                </div>
              </Button>
            </div>

            {/* Cart Sheet */}
            {isCartOpen && (
              <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setIsCartOpen(false)}>
                <div 
                  className="fixed bottom-0 left-0 right-0 bg-white rounded-t-lg max-h-[70vh] flex flex-col z-50"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Sheet Header */}
                  <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-900 font-poppins">Keranjang</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsCartOpen(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Cart Items */}
                  <div className="flex-1 overflow-y-auto p-4">
                    <div className="space-y-3">
                      {cartItems.map(item => (
                        <CartItem
                          key={item.id}
                          item={item}
                          onUpdateQuantity={updateQuantity}
                          onRemoveItem={removeFromCart}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Cart Footer */}
                  <div className="p-4 border-t border-gray-200 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-lg font-poppins">Total:</span>
                      <span className="font-bold text-xl text-green-600 font-poppins">
                        Rp {getTotalAmount().toLocaleString()}
                      </span>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        onClick={clearCart}
                        variant="outline"
                        className="flex-1 font-poppins"
                      >
                        Kosongkan
                      </Button>
                      <Button
                        onClick={() => setIsPaymentModalOpen(true)}
                        className="flex-1 font-poppins"
                      >
                        <Receipt className="h-4 w-4 mr-2" />
                        Bayar
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        cartItems={cartItems}
        total={getTotalAmount()}
        onPayment={handlePayment}
      />
    </div>
  );
}