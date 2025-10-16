// ======= KIỂM TRA LOGIN =======
function checkLogin() {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const userNameSpan = document.querySelector(".user-name");
    const loginBtn = document.querySelector(".login-btn");

    if (user && user.username) {
        userNameSpan.textContent = user.username;
        loginBtn.style.display = "none";

        // Thêm nút đăng xuất
        const logoutBtn = document.createElement("button");
        logoutBtn.textContent = "Đăng xuất";
        logoutBtn.classList.add("btn", "btn-outline-danger", "ms-2");
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("currentUser");
            window.location.reload();
        });
        userNameSpan.insertAdjacentElement("afterend", logoutBtn);
    } else {
        userNameSpan.textContent = "";
        loginBtn.style.display = "inline-block";
    }
}

// ======= GIỎ HÀNG =======
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    const cartBtn = document.querySelector("a[href='giohang.html']");
    if (cartBtn) {
        let total = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBtn.textContent = `🛒 Giỏ hàng (${total})`;
    }
}

function addToCart(item) {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user) {
        alert("Vui lòng đăng nhập trước khi thêm vào giỏ hàng!");
        window.location.href = "taikhoan.html";
        return;
    }

    const existing = cart.find(p => p.name === item.name);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    saveCart();
    updateCartCount();
    alert(item.name + " đã được thêm vào giỏ hàng!");
}

// ======= DOM READY =======
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".add-to-cart").forEach(btn => {
        btn.addEventListener("click", () => {
            const item = {
                name: btn.dataset.name,
                price: parseInt(btn.dataset.price),
                img: btn.dataset.img
            };
            addToCart(item);
        });
    });

    updateCartCount();

    // ======= TÌM KIẾM SẢN PHẨM =======
    const searchForm = document.getElementById("searchForm");
    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const query = document.getElementById("searchInput").value.toLowerCase();
            const products = document.querySelectorAll("#product-list .card");
            products.forEach(card => {
                const title = card.querySelector(".card-title").textContent.toLowerCase();
                card.parentElement.style.display = title.includes(query) ? "block" : "none";
            });
        });
    }
});

// ======= ĐĂNG NHẬP / ĐĂNG KÝ =======
const loginForm = document.querySelector("#login-form form");
const registerForm = document.querySelector("#register-form form");

if (loginForm) {
    loginForm.addEventListener("submit", e => {
        e.preventDefault();
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const msg = document.getElementById("login-msg");

        if (!username || !password) {
            msg.textContent = "Vui lòng nhập đầy đủ!";
            return;
        }

        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            localStorage.setItem("currentUser", JSON.stringify(user));
            msg.textContent = "Đăng nhập thành công!";
            setTimeout(() => { window.location.href = "index.html"; }, 1000);
        } else {
            msg.textContent = "Tên đăng nhập hoặc mật khẩu sai!";
        }
    });
}

if (registerForm) {
    registerForm.addEventListener("submit", e => {
        e.preventDefault();
        const newUsername = document.getElementById("new-username").value.trim();
        const newPassword = document.getElementById("new-password").value.trim();
        const fullname = document.getElementById("fullname").value.trim();
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const msg = document.getElementById("register-msg");

        if (!newUsername || !newPassword || !fullname) {
            msg.textContent = "Vui lòng nhập đầy đủ!";
            return;
        }

        if (users.find(u => u.username === newUsername)) {
            msg.textContent = "Tài khoản đã tồn tại!";
            return;
        }

        const newUser = { username: newUsername, password: newPassword, fullname };
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));
        msg.textContent = "Đăng ký thành công!";
        setTimeout(() => { window.location.href = "taikhoan.html"; }, 1000);
    });
}
// ======= TÌM KIẾM SẢN PHẨM =======
const searchForm = document.getElementById("searchForm");
if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const query = document.getElementById("searchInput").value.trim().toLowerCase();
        const productItems = document.querySelectorAll("#product-list > .col-md-3"); // lấy từng khối sản phẩm

        let found = 0;
        productItems.forEach(item => {
            const title = item.querySelector(".card-title").textContent.toLowerCase();
            if (title.includes(query)) {
                item.style.display = ""; // hiện lại theo mặc định (Bootstrap)
                found++;
            } else {
                item.style.display = "none"; // ẩn sản phẩm
            }
        });

        if (found === 0) {
            alert("Không tìm thấy sản phẩm nào phù hợp!");
        }
    });
}
