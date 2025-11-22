'use client';

import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  emoji: string;
}

interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  {
    id: 1,
    name: 'هاتف ذكي',
    price: 2999,
    description: 'هاتف ذكي بمواصفات عالية وكاميرا متطورة',
    emoji: '📱'
  },
  {
    id: 2,
    name: 'حاسوب محمول',
    price: 4999,
    description: 'حاسوب محمول قوي للعمل والألعاب',
    emoji: '💻'
  },
  {
    id: 3,
    name: 'سماعات لاسلكية',
    price: 799,
    description: 'سماعات بلوتوث بجودة صوت عالية',
    emoji: '🎧'
  },
  {
    id: 4,
    name: 'ساعة ذكية',
    price: 1299,
    description: 'ساعة ذكية لمتابعة اللياقة والصحة',
    emoji: '⌚'
  },
  {
    id: 5,
    name: 'كاميرا رقمية',
    price: 3499,
    description: 'كاميرا احترافية للتصوير الفوتوغرافي',
    emoji: '📷'
  },
  {
    id: 6,
    name: 'تابلت',
    price: 2199,
    description: 'جهاز لوحي بشاشة كبيرة ووضوح عالي',
    emoji: '📲'
  },
  {
    id: 7,
    name: 'جهاز ألعاب',
    price: 2799,
    description: 'جهاز ألعاب منزلي بأحدث التقنيات',
    emoji: '🎮'
  },
  {
    id: 8,
    name: 'طابعة ذكية',
    price: 899,
    description: 'طابعة متعددة الوظائف مع واي فاي',
    emoji: '🖨️'
  },
  {
    id: 9,
    name: 'شاشة ذكية',
    price: 1899,
    description: 'شاشة 4K بتقنية HDR',
    emoji: '🖥️'
  }
];

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <>
      <header>
        <div className="container header-content">
          <h1>🛍️ متجر الكتروني</h1>
          <div className="cart-icon" onClick={() => setShowCart(true)}>
            <span className="cart-count">{getTotalItems()}</span>
            🛒 السلة
          </div>
        </div>
      </header>

      <main>
        <div className="container">
          <h2 style={{ fontSize: '24px', marginBottom: '10px' }}>المنتجات المتاحة</h2>
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.emoji}</div>
                <div className="product-info">
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">{product.price} ر.س</span>
                    <button
                      className="add-to-cart-btn"
                      onClick={() => addToCart(product)}
                    >
                      إضافة للسلة
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {showCart && (
        <div className="cart-modal" onClick={() => setShowCart(false)}>
          <div className="cart-content" onClick={e => e.stopPropagation()}>
            <div className="cart-header">
              <h2>🛒 سلة التسوق</h2>
              <button className="close-btn" onClick={() => setShowCart(false)}>
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <p style={{ fontSize: '18px' }}>السلة فارغة</p>
                <p>أضف منتجات لبدء التسوق</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-info">
                        <h3>
                          {item.emoji} {item.name}
                        </h3>
                        <p className="cart-item-price">
                          {item.price} ر.س × {item.quantity} = {item.price * item.quantity} ر.س
                        </p>
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        حذف
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  المجموع الكلي: {getTotalPrice()} ر.س
                </div>

                <button className="checkout-btn">
                  إتمام الشراء ✓
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
