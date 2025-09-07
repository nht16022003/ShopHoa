const products = [
    {
        image: "CodeNhom08/Images/Hoa1.webp",
        name: "Hoa Cưới Tulip Trắng 10 Bông – Thanh Khiết & Tinh Tế",
        price: 1200000
    },
    {
        image: "CodeNhom08/Images/Hoa2.webp",
        name: "Hoa cưới Tulip",
        price: 1500000
    },
    {
        image: "CodeNhom08/Images/Hoa3.webp",
        name: "Hoa cưới Hồng Trắng mix phi yến",
        price: 1000000
    },
    {
        image: "CodeNhom08/Images/Hoa4.webp",
        name: "Hoa cưới hồng trắng",
        price: 1000000
    },
    {
        image: "CodeNhom08/Images/Hoa5.webp",
        name: "Hoa cưới cát tường mix hồng trắng",
        price: 800000
    },
    {
        image: "CodeNhom08/Images/Hoa6.webp",
        name: "Hoa cưới tulip SP000007",
        price: 1500000
    },
    {
        image: "CodeNhom08/Images/Hoa7.webp",
        name: "Hoa cưới hồng đỏ SP000009",
        price: 800000
    },
    {
        image: "CodeNhom08/Images/Hoa8.webp",
        name: "Hoa cưới tone hồng SP000010",
        price: 800000
    },
    {
        image: "CodeNhom08/Images/Hoa9.webp",
        name: "Hoa cưới tulip mix cát tường",
        price: 1500000
    },
    {
        image: "CodeNhom08/Images/Hoa10.webp",
        name: "Hoa cưới cally mix tulip SP000018",
        price: 2000000
    },
    {
        image: "CodeNhom08/Images/Hoa11.webp",
        name: "Hoa cưới tulip SP000036",
        price: 1100000
    },
    {
        image: "CodeNhom08/Images/Hoa12.webp",
        name: "Hoa cưới hướng dương mix tana",
        price: 600000
    },
    {
        image: "CodeNhom08/Images/Hoa13.webp",
        name: "Hoa cưới sen đá SP000038",
        price: 900000
    },
    {
        image: "CodeNhom08/Images/Hoa14.webp",
        name: "Hoa cưới tulip trắng SP000048",
        price: 1100000
    },
    {
        image: "CodeNhom08/Images/Hoa15.webp",
        name: "Hoa cưới hồng mix baby SP000049",
        price: 800000
    },
    {
        image: "CodeNhom08/Images/Hoa16.webp",
        name: "Hoa cưới hồng mix baby SP000050",
        price: 1000000
    },
    {
        image: "CodeNhom08/Images/Hoa17.webp",
        name: "Hoa cưới hồng mix baby SP000051",
        price: 1000000
    },
    {
        image: "CodeNhom08/Images/Hoa18.webp",
        name: "Hoa cưới tulip mix cally hồng SP000052",
        price: 1500000
    },
    {
        image: "CodeNhom08/Images/Hoa19.webp",
        name: "Hoa cưới tulip SP000053",
        price: 1100000
    },
    {
        image: "CodeNhom08/Images/Hoa20.webp",
        name: "Hoa cưới tulip mix cally SP000054",
        price: 1500000
    },
    {
        image: "CodeNhom08/Images/Hoa21.webp",
        name: "Hoa hồng cưới",
        price: 800000
    },
    {
        image: "CodeNhom08/Images/Hoa22.webp",
        name: "Hoa cưới khô",
        price: 1500000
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
