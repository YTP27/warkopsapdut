import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js';

const app = new Hono();

app.use('*', cors({ origin: '*' }));
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Hapus import kv_store yang sudah tidak digunakan

// PRODUCTS (MENUS) ENDPOINTS
// Menggunakan tabel 'menus' di database Supabase
app.get('/make-server-8185640a/products', async (c) => {
  try {
    const { data: products, error } = await supabase.from('menus').select('*');
    if (error) throw error;
    return c.json({ success: true, data: products });
  } catch (error) {
    console.log('Error fetching products:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

app.post('/make-server-8185640a/products', async (c) => {
  try {
    const productData = await c.req.json();
    const { data, error } = await supabase.from('menus').insert(productData).select();
    if (error) throw error;
    return c.json({ success: true, data: data[0] });
  } catch (error) {
    console.log('Error adding product:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

app.put('/make-server-8185640a/products/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const productData = await c.req.json();
    const { data, error } = await supabase.from('menus').update(productData).eq('id', id).select();
    if (error) throw error;
    return c.json({ success: true, data: data[0] });
  } catch (error) {
    console.log('Error updating product:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

app.delete('/make-server-8185640a/products/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const { error } = await supabase.from('menus').delete().eq('id', id);
    if (error) throw error;
    return c.json({ success: true });
  } catch (error) {
    console.log('Error deleting product:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// TRANSACTIONS (ORDERS & ORDER ITEMS) ENDPOINTS
// Menggunakan tabel 'orders' dan 'order_items'
app.post('/make-server-8185640a/transactions', async (c) => {
  try {
    const transactionData = await c.req.json();
    
    // Masukkan data ke tabel 'orders'
    const { data: orderData, error: orderError } = await supabase.from('orders')
      .insert({
        total: transactionData.total,
        user_id: transactionData.userId || null, // Asumsi user_id opsional
        payment_method: transactionData.payment_method,
        status: transactionData.status
      })
      .select();
    
    if (orderError) throw orderError;
    
    const orderId = orderData[0].id;
    const itemsToInsert = transactionData.items.map(item => ({
      order_id: orderId,
      menu_id: item.id,
      qty: item.quantity,
      subtotal: item.price * item.quantity,
      price_at_order: item.price
    }));
    
    // Masukkan data item ke tabel 'order_items'
    const { error: itemsError } = await supabase.from('order_items').insert(itemsToInsert);
    if (itemsError) throw itemsError;
    
    return c.json({ success: true, data: { ...transactionData, id: orderId } });
  } catch (error) {
    console.log('Error processing transaction:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Anda perlu mengupdate semua endpoint lain (expenses, reports, dashboard)
// untuk menggunakan supabase.from() dan metode SQL yang benar,
// karena data Anda kini ada di tabel database.

Deno.serve(app.fetch);