const products = [
    { id: 1, name: "Hộp hoa hồng xanh mix phăng,đồng tiền,cát tường", price: 2000000, img: "CodeNhom08/Images/Hộp hoa hồng xanh mix phăng,đồng tiền,cát tường.jpg" },
    { id: 2, name: "Giỏ Hoa Cam – Trắng – Lời Tri Ân Tươi Sáng & Ấm Áp", price: null, img: "CodeNhom08/Images/Giỏ Hoa Cam – Trắng – Lời Tri Ân Tươi Sáng & Ấm Áp.webp" },
    { id: 3, name: "Giỏ hoa hồng mix hồng trắng", price: null, img: "CodeNhom08/Images/Giỏ hoa hồng mix hồng trắng.webp" },
    { id: 4, name: "Giỏ hoa khai trương SP000004", price: 1500000, img: "CodeNhom08/Images/Giỏ hoa khai trương SP000004.webp" },
    { id: 5, name: "Giỏ hoa khai trương SP000023", price: 3000000, img: "CodeNhom08/Images/Giỏ hoa khai trương SP000023.webp" },
    { id: 6, name: "Giỏ hoa khai trương,chúc mừng", price: 3500000, img: "CodeNhom08/Images/Giỏ hoa khai trương,chúc mừng.webp" },
    { id: 7, name: "Giỏ Hoa Sáp Hồng Xanh Dương - Chúc Mừng Trọng Thị & Sang Trọng", price: 4500000, img: "CodeNhom08/Images/Giỏ Hoa Sáp Hồng Xanh Dương - Chúc Mừng Trọng Thị & Sang Trọng.webp" },
    { id: 8, name: "Giỏ hoa tone hồng pastel – trắng, dáng bán nguyệt, mang nét ngọt ngào", price: null, img: "CodeNhom08/Images/Giỏ hoa tone hồng pastel – trắng, dáng bán nguyệt, mang nét ngọt ngào.webp" }
  ];

  let currentProducts = [...products];
  let cart = [];

  function renderProducts() {
    const list = document.getElementById("product-list");
    list.innerHTML = '';
    currentProducts.forEach((p) => {
      list.innerHTML += `
        <div class="col-md-3">
          <div class="product-card h-100">
            <img src="${p.img}" class="product-img" alt="${p.name}">
            <div class="product-title">${p.name}</div>
            <div class="product-price">
              ${
                p.price
                  ? `<span class="price-number">${p.price.toLocaleString("vi-VN")}₫</span>
                     <button class="cart-btn" onclick="addToCart(${p.id})" title="Thêm vào giỏ">🛒</button>`
                  : `<span class="price-contact">Liên hệ</span>`
              }
            </div>
          </div>
        </div>`;
    });
  }

  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.price) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        img: product.img,
        quantity: 1
      });
    }
    
    updateCartUI();
    showCartNotification(product.name);
  }

  function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    renderCartItems();
  }

  function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
      item.quantity = newQuantity;
      updateCartUI();
      renderCartItems();
    }
  }

  function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (totalItems > 0) {
      badge.style.display = 'flex';
      badge.textContent = totalItems;
    } else {
      badge.style.display = 'none';
    }
  }

  function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="empty-cart">
          <div style="font-size: 3rem; margin-bottom: 15px;">🛒</div>
          <p>Giỏ hàng của bạn đang trống</p>
          <p style="font-size: 0.9rem; color: #666;">Hãy thêm một số bó hoa đẹp vào giỏ nhé!</p>
        </div>
      `;
      cartTotal.style.display = 'none';
      return;
    }

    let cartHTML = '';
    let total = 0;

    cart.forEach(item => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;
      
      cartHTML += `
        <div class="cart-item">
          <div class="d-flex gap-3">
            <img src="${item.img}" class="cart-item-img" alt="${item.name}">
            <div class="flex-grow-1">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">${item.price.toLocaleString("vi-VN")}₫</div>
              <div class="quantity-controls">
                <button class="quantity-btn btn btn-sm" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <input type="number" class="form-control form-control-sm text-center" style="width: 60px;" value="${item.quantity}" 
                       onchange="updateQuantity(${item.id}, parseInt(this.value) || 0)" min="1">
                <button class="quantity-btn btn btn-sm" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
              </div>
              <button class="btn btn-danger btn-sm mt-2" onclick="removeFromCart(${item.id})">🗑️ Xóa</button>
            </div>
            <div class="text-end">
              <div class="cart-item-price fw-bold">${itemTotal.toLocaleString("vi-VN")}₫</div>
            </div>
          </div>
        </div>
      `;
    });

    cartItemsContainer.innerHTML = cartHTML;
    document.getElementById('totalAmount').textContent = total.toLocaleString("vi-VN") + '₫';
    cartTotal.style.display = 'block';
  }

  function openCart() {
    document.getElementById('cartSidebar').classList.add('active');
    document.getElementById('cartOverlay').classList.add('active');
    renderCartItems();
  }

  function closeCart() {
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('cartOverlay').classList.remove('active');
  }

  function checkout() {
    if (cart.length === 0) return;
    
    const form = document.getElementById('customerForm');
    const formData = new FormData(form);
    
    // Kiểm tra form validation
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }
    
    // Lấy thông tin khách hàng
    const customerInfo = {
      name: document.getElementById('customerName').value,
      phone: document.getElementById('customerPhone').value,
      address: document.getElementById('customerAddress').value,
      note: document.getElementById('customerNote').value
    };
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Tạo chi tiết đơn hàng
    let orderDetails = '📋 THÔNG TIN ĐỚN HÀNG\n\n';
    orderDetails += `👤 Khách hàng: ${customerInfo.name}\n`;
    orderDetails += `📞 Điện thoại: ${customerInfo.phone}\n`;
    orderDetails += `📍 Địa chỉ: ${customerInfo.address}\n`;
    if (customerInfo.note) {
      orderDetails += `📝 Ghi chú: ${customerInfo.note}\n`;
    }
    orderDetails += '\n🛒 SẢN PHẨM:\n';
    
    cart.forEach(item => {
      orderDetails += `• ${item.name} x${item.quantity} - ${(item.price * item.quantity).toLocaleString("vi-VN")}₫\n`;
    });
    
    orderDetails += `\n💰 Tổng tiền: ${total.toLocaleString("vi-VN")}₫`;
    
    alert(`🎉 Đặt hàng thành công!\n\n${orderDetails}\n\nChúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất!`);
    
    // Reset form và giỏ hàng
    form.reset();
    form.classList.remove('was-validated');
    cart = [];
    updateCartUI();
    closeCart();
  }

  // Xử lý submit form
  document.addEventListener('DOMContentLoaded', function() {
    const customerForm = document.getElementById('customerForm');
    if (customerForm) {
      customerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        checkout();
      });
    }
  });

  function showCartNotification(productName) {
    // Tạo thông báo tạm thời
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: var(--btn-color);
      color: white;
      padding: 15px 20px;
      border-radius: 8px;
      z-index: 9999;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      animation: slideIn 0.3s ease;
    `;
    notification.innerHTML = `✅ Đã thêm "${productName}" vào giỏ hàng`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }

  // Thêm CSS animation cho notification
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `;
  document.head.appendChild(style);

  // Sorting functions
  function sortAZ() {
    currentProducts.sort((a, b) => a.name.localeCompare(b.name));
    renderProducts();
  }

  function sortZA() {
    currentProducts.sort((a, b) => b.name.localeCompare(a.name));
    renderProducts();
  }

  function sortByPriceLow() {
    currentProducts.sort((a, b) => (a.price || Infinity) - (b.price || Infinity));
    renderProducts();
  }

  function sortByPriceHigh() {
    currentProducts.sort((a, b) => (b.price || -1) - (a.price || -1));
    renderProducts();
  }

  function sortByDefault() {
    currentProducts = [...products];
    renderProducts();
  }

  function showAll() {
    alert("🎯 Bộ lọc nâng cao sẽ được cập nhật sau!");
  }
document.getElementById("searchInput").addEventListener("input", () => {
  const keyword = document.getElementById("searchInput").value.toLowerCase().trim();
  const filtered = products.filter(p => p.name.toLowerCase().includes(keyword));
  renderProducts(filtered);
});
  // Khởi tạo trang
  renderProducts();