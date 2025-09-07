const products = [
    {
        image: "CodeNhom08/Images/Hoa1.webp",
        name: "Bó Hoa Sáp Xanh Pastel – Độc Đáo & Tinh Tế Như Lời Nhắn “You Are Sunshine”",
        price: 150000
    },
    {
        image: "CodeNhom08/Images/Hoa2.webp",
        name: "Bó Hoa Sáp Xanh Pastel 20 Bông – Tươi Mát & Ấn Tượng Lâu Dài",
        price: 350000
    },
    {
        image: "CodeNhom08/Images/Hoa3.webp",
        name: "Bó Hoa Sáp Xanh Pastel – Đẳng Cấp & Trường Tồn Như Tình Yêu Lâu Dài",
        price: 400000
    },
    {
        image: "CodeNhom08/Images/Hoa4.webp",
        name: "Bó Hoa Bi Khô Đỏ – Cá Tính & Ấn Tượng Khó Phai",
        price: 450000
    },
    {
        image: "CodeNhom08/Images/Hoa5.webp",
        name: " Bó Hoa Sáp Hồng Đậm – “Every Love You” – Đậm Đà & Lâu Bền Như Tình Yêu",
        price: 300000
    },
    {
        image: "CodeNhom08/Images/Hoa6.webp",
        name: "🌸 Bó Hoa Sáp Hồng Pastel – Dịu Dàng & Dễ Thương Như Ánh Mắt Người Thương",
        price: 200000
    },
    {
        image: "CodeNhom08/Images/Hoa7.webp",
        name: "💼 Giỏ Hoa Sáp Hồng – Xanh Dương: Chúc Mừng Trọng Thị & Sang Trọng Lịch Lãm",
        price: 450000
    },
    {
        image: "CodeNhom08/Images/Hoa8.webp",
        name: "Bó hoa sáp xanh 19 bông",
        price: 300000
    },
    {
        image: "CodeNhom08/Images/Hoa9.webp",
        name: "Bó hoa sáp hồng nhạt",
        price: 150000
    },
    {
        image: "CodeNhom08/Images/Hoa10.webp",
        name: "Bó hoa nhũ xanh ngọc",
        price: 200000
    },
    {
        image: "CodeNhom08/Images/Hoa11.webp",
        name: "Bó hoa sáp hoa hồng",
        price: 370000
    },
    {
        image: "CodeNhom08/Images/Hoa12.webp",
        name: "Bó hoa sáp mix màu hồng",
        price: 370000
    },
    {
        image: "CodeNhom08/Images/Hoa13.webp",
        name: "Bó hoa sáp mix màu",
        price: 370000
    },
    {
        image: "CodeNhom08/Images/Hoa14.webp",
        name: "Bó hoa gấu tặng",
        price: 450000
    },
    {
        image: "CodeNhom08/Images/Hoa15.webp",
        name: "Bó hoa Hồng sáp bông SP000043",
        price: 350000
    },
    {
        image: "CodeNhom08/Images/Hoa16.webp",
        name: "Hoa Hồng sáp 19 bông",
        price: 300000
    },
    {
        image: "CodeNhom08/Images/Hoa17.webp",
        name: "Giỏ hoa hồng mix cúc mẫu đơn",
        price: 570000
    },
    {
        image: "CodeNhom08/Images/Hoa18.webp",
        name: "Hoa Hồng sáp 10 bông SP000046",
        price: 250000
    },
    {
        image: "CodeNhom08/Images/Hoa19.webp",
        name: "Giỏ hoa hồng mix",
        price: 600000
    },
    {
        image: "CodeNhom08/Images/Hoa20.webp",
        name: "Hoa Hồng sáp công chúa SP000057",
        price: 600000
    },
    {
        image: "CodeNhom08/Images/Hoa21.webp",
        name: "Hoa sáp công chúa",
        price: 550000
    },
    {
        image: "CodeNhom08/Images/Hoa22.webp",
        name: "giỏ hoa sáp",
        price: 450000
    },
    {
        image: "CodeNhom08/Images/Hoa23.webp",
        name: "bó hoa sáp",
        price: 270000
    },
    {
        image: "CodeNhom08/Images/Hoa24.webp",
        name: "hộp hoa sáp",
        price: 450000
    },
]
function renderProducts(data) {
    const list = document.querySelector("#product-list");
    list.innerHTML = '';
    let temp = "";
    data.forEach(p => {
        temp = `
        <div class="col-3 fade-up">
                <div class="item-product">
                    <form class="product-block">
                        <div class="product-img">
                            <img src="${p.image}"  alt="${p.name}">
                        </div>
                        <div class="product-info">
                            <div class="product-name">
                                <h3 class="card-title"> ${p.name}</h3>
                            </div>
                            <div class="product-price-cart">
                                <div>
                                    <span class="card-text price">${p.price.toLocaleString('vi-VN')}đ</span>
                                </div>
                                <div>
                                    <button class="btn-cart">
                                        <i class=" fa-solid fa-cart-plus"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
        </div>
        `;
        list.innerHTML += temp;
        const fadeUps = document.querySelectorAll('.fade-up');
        fadeUps.forEach(el => observer.observe(el));
    });
}
function sortProducts(type) {
    let sorted = [...products];
    switch (type) {
        case "sort-asc":
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case "sort-desc":
            sorted.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case "price-asc":
            sorted.sort((a, b) => a.price - b.price);
            break;
        case "price-desc":
            sorted.sort((a, b) => b.price - a.price);
            break;
        default:
            // giữ nguyên
            break;
    }
    renderProducts(sorted);
}
const sortButtons = document.querySelectorAll(".btn a");
function clearActiveButtons() {
    sortButtons.forEach(btn => btn.classList.remove('active'));
}
//bắt sự kiện nút và sắp xếp lại sản phẩm
sortButtons.forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        clearActiveButtons();
        this.classList.add('active');
        const sortType = btn.dataset.sort;
        sortProducts(sortType);
    });
});
// hiệu ứng trượt lên nhẹ
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
        else{
        entry.target.classList.remove('show');
        }
    });
}, {
    threshold: 0.1
});

document.addEventListener("DOMContentLoaded", () => {
    renderProducts(products);
});

document.getElementById("searchInput").addEventListener("input", () => {
  const keyword = document.getElementById("searchInput").value.toLowerCase().trim();
  const filtered = products.filter(p => p.name.toLowerCase().includes(keyword));
  renderProducts(filtered);
});
