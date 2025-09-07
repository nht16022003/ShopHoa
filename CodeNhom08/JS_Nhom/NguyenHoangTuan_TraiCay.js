// Danh sách trái cây
const productsTraiCay = [
    {
        img: "CodeNhom08/Images/Le-Nam-Phi-Tru-Cape.jpg",
        name: "Lê Nam Phi - Lê Forelle (1kg)",
        price: 140000
    },
    {
        img: "CodeNhom08/Images/Cam-Valencia-Ai-Cập.webp",
        name: "Cam Valencia (1kg)",
        price: 150000
    },
    {
        img: "CodeNhom08/Images/Nho-xanh-Sunpower.jpg",
        name: "Nho xanh hông hạt - Sunpowwer - Túi (1kg)",
        price: 140000
    },
    {
        img: "CodeNhom08/Images/Nho-do-Ruby-Rush.jpg",
        name: "Nho đỏ Ruby Rush Mỹ (1kg)",
        price: 220000
    },
    {
        img: "CodeNhom08/Images/Táo-Tessa-Hà-Lan.webp",
        name: "Táo Tessa Hà Lan (1kg)",
        price: 800000
    },
    {
        img: "CodeNhom08/Images/tao-tui-nam-phi.jpg",
        name: "Táo túi Nam Phi (1kg)",
        price: 1500000
    },
    {
        img: "CodeNhom08/Images/Thung-Tao-Fuji-Red-Nam-Phi-300x300.jpg",
        name: "Táo Fuji Red MARTLET Nam Phi (1kg)",
        price: 65000
    },
    {
        img: "CodeNhom08/Images/Tao-Fuji-Red-Dutoit-Nam-Phi-300x300.jpg",
        name: "Táo fuji Red Dutoit Nam Phi (1kg)",
        price: 65000
    },
    {
        img: "CodeNhom08/Images/Nho-den-khong-hat-300x300.webp",
        name: "Nho đen không hạt Chile (1kg)",
        price: 220000
    },
    {
        img: "CodeNhom08/Images/Le-Ha-Giang-Viet-Nam-300x300.webp",
        name: "Lê Hà Giang (1kg)",
        price: 95000
    },
    {
        img: "CodeNhom08/Images/Thung-nho-xanh-Sweet-Globe-300x300.webp",
        name: "Nho xanh Sweet Globe Mỹ (1kg)",
        price: 290000
    },
    {
        img: "CodeNhom08/Images/dau-tay-trang-300x300.webp",
        name: "Dâu Bạch Tuyết (Hộp 400gr)",
        price: 490000
    }
];

// Hàm hiển thị sản phẩm
function renderProducts(data, listId) {
    const list = document.querySelector(listId);
    list.innerHTML = '';

    data.forEach(p => {
        const priceText = p.price ? `${p.price.toLocaleString('vi-VN')}₫` : 'Liên hệ';
        const html = `
            <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 fade-in">
                <div class="card product-card h-100">
                    <img src="${p.img}" 
                        class="card-img-top product-img product-info-btn" 
                        alt="${p.name}" 
                        data-name="${p.name}"
                        data-price="${p.price}"
                        data-img="${p.img}">
                    <div class="card-body d-flex flex-column">
                        <h6 class="card-title text-truncate" title="${p.name}">${p.name}</h6>
                        <div class="d-flex justify-content-between align-items-center mt-auto">
                            <span class="fw-bold text-danger">${priceText}</span>
                            <button class="btn btn-outline-success btn-sm add-to-cart-btn" data-name="${p.name}" data-price="${p.price}">
                                <i class="fa-solid fa-cart-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        list.insertAdjacentHTML('beforeend', html);
    });
}

// Gọi sau khi DOM sẵn sàng
document.addEventListener("DOMContentLoaded", () => {
    renderProducts(productsTraiCay, '#product-list_tc');
});
