import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { CreditCard, Banknote, Smartphone } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  total: number;
  onPayment: (paymentData: {
    method: string;
    paid: number;
    change: number;
  }) => void;
}

export default function PaymentModal({ 
  isOpen, 
  onClose, 
  cartItems, 
  total, 
  onPayment 
}: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [paidAmount, setPaidAmount] = useState(total);

  const change = paidAmount - total;

  const handlePayment = () => {
    if (paymentMethod === 'cash' && paidAmount < total) {
      alert('Jumlah bayar tidak mencukupi!');
      return;
    }

    onPayment({
      method: paymentMethod,
      paid: paidAmount,
      change: paymentMethod === 'cash' ? change : 0
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-poppins">Pembayaran</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Order Summary */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium mb-2 font-poppins">Ringkasan Pesanan</h4>
            <div className="space-y-1">
              {cartItems.map((item, index) => (
                <div key={index} className="flex justify-between text-sm font-poppins">
                  <span>{item.name} x{item.quantity}</span>
                  <span>Rp {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t mt-2 pt-2 flex justify-between font-semibold font-poppins">
              <span>Total</span>
              <span>Rp {total.toLocaleString()}</span>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-3">
            <Label className="font-poppins">Metode Pembayaran</Label>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="cash" id="cash" />
                <Label htmlFor="cash" className="flex items-center font-poppins">
                  <Banknote className="h-4 w-4 mr-2" />
                  Tunai
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex items-center font-poppins">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Kartu Debit/Kredit
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="digital" id="digital" />
                <Label htmlFor="digital" className="flex items-center font-poppins">
                  <Smartphone className="h-4 w-4 mr-2" />
                  Digital Wallet
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Payment Amount */}
          {paymentMethod === 'cash' && (
            <div className="space-y-2">
              <Label htmlFor="paid" className="font-poppins">Jumlah Bayar</Label>
              <Input
                id="paid"
                type="number"
                value={paidAmount}
                onChange={(e) => setPaidAmount(Number(e.target.value))}
                className="font-poppins"
              />
              {change >= 0 && (
                <p className="text-sm text-green-600 font-poppins">
                  Kembalian: Rp {change.toLocaleString()}
                </p>
              )}
              {change < 0 && (
                <p className="text-sm text-red-600 font-poppins">
                  Kurang: Rp {Math.abs(change).toLocaleString()}
                </p>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-2 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1 font-poppins">
              Batal
            </Button>
            <Button onClick={handlePayment} className="flex-1 font-poppins">
              Bayar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}