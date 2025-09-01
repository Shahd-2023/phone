// ----------------- عرض منتجات السلة -----------------
let allProducts = document.querySelector(".products_2");
let ProductsInCart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];


// ----------------- التحكم في الكمية -----------------
function increaseQty(id) {
   
    let item = ProductsInCart.find(p => p.id === id);
    if (item) {
        item.qty = (item.qty || 1) + 1;
    }
    localStorage.setItem("ProductsInCart", JSON.stringify(ProductsInCart));
    drawCartProducts(ProductsInCart);
    updateBadge(ProductsInCart);
}

function decreaseQty(id) {
    
    let item2 = cart.find(p => p.id === id);
    if (item2) {
        item2.qty = (item2.qty || 1) - 1;
        if (item2.qty < 1) {
            ProductsInCart = ProductsInCart.filter(p => p.id !== id); // لو أقل من 1 يشيل المنتج
        }
    }
    localStorage.setItem("ProductsInCart", JSON.stringify(ProductsInCart));
    drawCartProducts(ProductsInCart);
    updateBadge(ProductsInCart);
}

// ----------------- حذف منتج -----------------
function removeFromCart(id) {
    
    let filteredItems = ProductsInCart.filter((item) => item.id !== id);
    localStorage.setItem("ProductsInCart", JSON.stringify(filteredItems));
    drawCartProducts(filteredItems);
    updateBadge(filteredItems);
}


// رسم المنتجات في السلة
function drawCartProducts(products) {
    let totalPrice = 0;

    let html = products.map(item => {
        let qty = item.qty || 1;
        let price = parseFloat(item.price);
        let itemTotal = price * qty;
        totalPrice += itemTotal;

        return `
        <div class="product-item-2">
            <img class="product-item-img-2" src="${item.imageUrl}" alt="">
            <div class="product-item-desc-2">
                <h2>${item.title}</h2>
                <p><span>Brand: </span>${item.brand}</p>
                <p><span>Price: </span>${price} EGP</p>
                
                <div>
                    <button onclick="decreaseQty(${item.id})" class="decrease-btn" style="padding:5px 8px;font-size:20px;background-color:white">-</button>
                    <span class="qty" style="padding:5px 5px;font-size:20px">${qty}</span>
                    <button onclick="increaseQty(${item.id})" class="increase-btn"  style="padding:5px 8px;font-size:20px;background-color:white">+</button>
                </div>
            </div>
            <div class="product-item-action-2">
                <button class="remove-from-cart" onClick="removeFromCart(${item.id})">Remove From Cart</button>
            </div>
        </div>
        `;
    });

    allProducts.innerHTML = html.join('') + `
        <hr>
        <h3 style="padding-top:30px" class="totalPrice">Total Price: ${totalPrice} EGP</h3>
    `;
}
// /////////////////

// أول تحميل
drawCartProducts(ProductsInCart);
function increaseQty(id) {
   
    let item = ProductsInCart.find(p => p.id === id);
    if (item) {
        item.qty = (item.qty || 1) + 1;
    }
    localStorage.setItem("ProductsInCart", JSON.stringify(ProductsInCart));
    drawCartProducts(ProductsInCart);
    updateBadge(ProductsInCart);
}

function decreaseQty(id) {
    let item2 = ProductsInCart.find(p => p.id === id);
    if (item2) {
        item2.qty = (item2.qty || 1) - 1;
        if (item2.qty < 1) {
            ProductsInCart = ProductsInCart.filter(p => p.id !== id); // لو أقل من 1 يشيل المنتج
        }
    }
    localStorage.setItem("ProductsInCart", JSON.stringify(ProductsInCart));
    drawCartProducts(ProductsInCart);
    updateBadge(ProductsInCart);
}

// ----------------- حذف منتج -----------------
function removeFromCart(id) {
    
    let filteredItems = ProductsInCart.filter((item) => item.id !== id);
    localStorage.setItem("ProductsInCart", JSON.stringify(filteredItems));
    drawCartProducts(filteredItems);
    updateBadge(filteredItems);
}



// ----------------- عرض المفضلة -----------------
let allFav = document.querySelector("#favList");
let ProductsInFav = JSON.parse(localStorage.getItem("ProductsInFav")) || [];

function drawFavProducts(favList) {
    let y = favList.map((item) => {
        return `
        <div class="product-item-3">
            <img class="product-item-img-3" src="${item.imageUrl}" alt="">
            <div class="product-item-desc-3">
                <h2>${item.title}</h2>
                <p><span>Brand: </span>${item.brand}</p>
            </div>
            <div class="product-item-action-3">
                <i class="fas fa-heart text-danger fav-remove" 
                   onclick="removeFromFav(${item.id})" 
                   style="cursor:pointer;"></i>
            </div>
        </div>
        `;
    });
    allFav.innerHTML = y.join("");
}

drawFavProducts(ProductsInFav);

function removeFromFav(id) {
    let fav = JSON.parse(localStorage.getItem("ProductsInFav")) || [];
    let filtered = fav.filter((item) => item.id !== id);
    localStorage.setItem("ProductsInFav", JSON.stringify(filtered));
    drawFavProducts(filtered);
}

// ----------------- البادچ (عدد المنتجات) -----------------
let cartProductDiv = document.querySelector(".carts-products div");
let badge = document.querySelector(".badge");

function updateBadge(cartItems) {
    cartProductDiv.innerHTML = "";
    cartItems.map((item) => {
        cartProductDiv.innerHTML += `<p>${item.title}</p>`;
    });

    if (cartItems.length > 0) {
        badge.style.display = "block";
        badge.innerHTML = cartItems.length;
    } else {
        badge.style.display = "none";
    }
}
// //////////////////

// التعامل مع زر +
document.querySelectorAll('.increase-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.cart-item');
        const qtyElem = item.querySelector('.qty');
        qtyElem.textContent = parseInt(qtyElem.textContent) + 1;
        updateTotal();
    });
});

// التعامل مع زر -
document.querySelectorAll('.decrease-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.cart-item');
        const qtyElem = item.querySelector('.qty');
        let qty = parseInt(qtyElem.textContent) - 1;

        if(qty < 1) {
            // إزالة المنتج من السلة
            item.remove();
        } else {
            qtyElem.textContent = qty;
        }
        updateTotal();
    });
});

// تحميل أول مرة
updateBadge(ProductsInCart);
// /////////////////////////////////////////////////////
// تخزين واسترجاع المفضلة
let favItems = localStorage.getItem("ProductsInFav") 
    ? JSON.parse(localStorage.getItem("ProductsInFav")) 
    : [];

function enableFavButtons() {
    let favIcons = document.querySelectorAll(".fav");
    favIcons.forEach((icon, index) => {
        let product = products[index];
        // عند فتح الصفحة: لو المنتج موجود في المفضلة خليه أحمر
        if (favItems.some(p => p.id === product.id)) {
            icon.style.color = "red";
        }

        icon.addEventListener("click", function () {
            let exists = favItems.some(p => p.id === product.id);
            if (exists) {
                // لو موجود: شيله
                favItems = favItems.filter(p => p.id !== product.id);
                icon.style.color = "black";
            } else {
                // لو مش موجود: ضيفه
                favItems.push(product);
                icon.style.color = "red";
            }
            // حفظ التحديث
            localStorage.setItem("ProductsInFav", JSON.stringify(favItems));
        });
    });
}

enableFavButtons();
// ////////////////////////////
