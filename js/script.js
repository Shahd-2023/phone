// ////////////////////////////////////////////////////////////////
// بيانات المستخدم
let userInfo= document.querySelector("#user-info");
let userData= document.querySelector("#user");
let links=document.querySelector("#links");
let logOutBtn=document.querySelector("#logout");
let CartIcon=document.querySelector("#cartIcon")
if(localStorage.getItem("fname")&&localStorage.getItem("lname")){
    
    links.remove()
    userInfo.style.display="flex"
     userData.innerHTML="Hello,"+" "+localStorage.getItem("fname");
     
}
if(localStorage.getItem("email")){
logOutBtn.style.display="block"
CartIcon.style.display="block"
}
else{logOutBtn.style.display="none";CartIcon.style.display="none"}
// let logOutBtn=document.querySelector("#logout");
logOutBtn.addEventListener("click", function(){
    localStorage.clear();
    setTimeout(() => {
    window.location="login.html"}
,1500);})
// ///////////////////////////////////////////////////////////////

// المنتجات
let allProducts = document.querySelector(".products");
let products=[
    { id:1,
         title:"Samsung Galaxy A05s",
          price:"7500EGP", brand:"Samsung",
           imageUrl:"images/A05.avif"},
    { id:2, 
        title:"Samsung Galaxy A15",
         price:"8599EGP",
          brand:"Samsung", 
          imageUrl:"images/A15.avif"},
    { id:3,
         title:"Honor X6c",
          price:"6599EGP", 
          brand:"Honor",
           imageUrl:"images/honor.avif"},
    { id:4,
         title:"Xiaomi Redmi 14C", 
         price:"7299EGP", 
         brand:"Xiaomi",
          imageUrl:"images/14c.avif"},
    { id:5,
         title:"Xiaomi Redmi Note 14", 
         price:"10200EGP",
          brand:"Xiaomi", 
          imageUrl:"images/note.avif"},
    { id:6,
         title:"Oppo A5", 
         price:"9695EGP",
          brand:"OPPO", 
          imageUrl:"images/A5.avif"},
    { id:7, 
        title:"Oppo A3",
         price:"11500EGP",
          brand:"OPPO",
           imageUrl:"images/A3.avif"},
    { id:8, 
        title:"Infinix Smart 10",
         price:"5222EGP",
          brand:"Infinix", 
          imageUrl:"images/10.avif"},
    { id:9,
         title:"GT30 Pro", 
         price:"19000EGP", 
         brand:"Infinix", 
         imageUrl:"images/GT30.avif"}
];
let ProductsInCart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];


function drawItems (){
    let y = products.map((item) =>{
        return `
        <div class="product-item prodec" data-name="${item.title}" data-brand="${item.brand}">
            <img class="product-item-img" src="${item.imageUrl}" alt="">
            <div class="product-item-desc">
                <h2>${item.title}</h2>
                <p><span>price: </span><span>${item.price}</span></p>
                <p><span>Brand: </span><span>${item.brand}</span></p>
            </div>
            <div class="product-item-action">
                <i class="fas fa-heart fav"></i>
                <button id="cartBtn-${item.id}" 
                        class="add-to-cart-2" 
                        onclick="toggleCart(${item.id})">
                  Add To Cart
                </button>
            </div>
        </div>`;
    });
    allProducts.innerHTML = y.join("");
}

function toggleCart(id){
    let product = products.find(p => p.id === id);
    let index = ProductsInCart.findIndex(p => p.id === id);
    let btn = document.getElementById(`cartBtn-${id}`);
if(localStorage.getItem("email")){
    if(index === -1){
        ProductsInCart.push(product);
        btn.innerText = "Remove From Cart";
        btn.classList.add("added");
    } else {
        ProductsInCart.splice(index, 1);
        btn.innerText = "Add To Cart";
        btn.classList.remove("added");
    }

    localStorage.setItem("ProductsInCart", JSON.stringify(ProductsInCart));
} else{
    window.location="login.html"
}
}



drawItems();


// ///////////////////////////////////////////////////////////////
// الكارت
let cartProductDiv = document.querySelector(".carts-products div");
let badge = document.querySelector(".badge");
let addedItem = localStorage.getItem("ProductsInCart")
  ? JSON.parse(localStorage.getItem("ProductsInCart"))
  : [];

// رسم المنتجات
function drawCartProducts() {
    let addedItem = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
    cartProductDiv.innerHTML = "";

 addedItem.forEach((item) => {
    let qty = Number(item.qty) || 1;
    let price = parseFloat(item.price) || 0;

    cartProductDiv.innerHTML += `
      <div class="mini-cart-card">
          <div class="mini-cart-info">
              ${item.title} — ${price * qty} EGP
          </div>
          <div class="mini-cart-qty">
              <button class="decrease-btn" data-id="${item.id}">-</button>
              <span>${qty}</span>
              <button class="increase-btn" data-id="${item.id}">+</button>
          </div>
      </div>
    `;
});


    // تحديث البادج
    if (addedItem.length > 0) {
        badge.style.display = "block";
        badge.innerHTML = addedItem.length;
    } else {
        badge.style.display = "none";
    }

    // ربط الأحداث (جوه هنا)
    document.querySelectorAll(".increase-btn").forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.stopPropagation();
            increaseQty(this.dataset.id);
        });
    });

    document.querySelectorAll(".decrease-btn").forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.stopPropagation();
            decreaseQty(this.dataset.id);
        });
    });
}

// دوال الزيادة والنقصان
function increaseQty(id) {
    let cart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
    let item = cart.find(p => p.id == id);
    if (item) {
        item.qty = (item.qty || 1) + 1;
    }
    localStorage.setItem("ProductsInCart", JSON.stringify(cart));
    drawCartProducts();
}

function decreaseQty(id) {
    let cart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
    let item = cart.find(p => p.id == id);
    if (item) {
        item.qty = (item.qty || 1) - 1;
        if (item.qty < 1) {
            cart = cart.filter(p => p.id != id);
        }
    }
    localStorage.setItem("ProductsInCart", JSON.stringify(cart));
    drawCartProducts();
}

// إضافة منتجات للسلة
function addToCart(id) {
    if(!localStorage.getItem("fname")) {
        window.location = "login.html";
        return;
    }

    let choosenItem = products.find((item) => item.id === id);

    // لو المنتج موجود بالفعل نزود الكمية
    let cart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
    let existing = cart.find(p => p.id === id);

    if (existing) {
        existing.qty = (existing.qty || 1) + 1;
    } else {
        choosenItem.qty = 1; // نبدأ من 1
        cart.push(choosenItem);
    }

    localStorage.setItem("ProductsInCart", JSON.stringify(cart));
    drawCartProducts();
}

// أول ما الصفحة تفتح
drawCartProducts();

// ///////////////////////////////////////////////////////////////
// فتح و قفل الكارت
let shoppingCartIcon=document.querySelector(".shopping-cart");
let cartsProducts=document.querySelector(".carts-products");
shoppingCartIcon.addEventListener("click",opencart)

function opencart(){
    if(cartProductDiv.innerHTML != ""){
        if(cartsProducts.style.display=="block"){
            cartsProducts.style.display="none"}
        else{cartsProducts.style.display="block"}
    }
}

// ///////////////////////////////////////////////////////////////
// البحث
let search=document.querySelector(".search")
let cards=document.querySelectorAll(".prodec")
let SearchBy=document.querySelector(".selec")
let btnsearch=document.querySelector(".btnsearch")

function searchProducts(){
    let searchValue=search.value.toLowerCase();         
    let filterType=SearchBy.value;
    cards.forEach(prod =>{
        let value=prod.dataset[filterType].toLowerCase();
        if(value.includes(searchValue)){
            prod.style.display="block"
        }else{
            prod.style.display="none"}
    })
}
// تفعيل البحث اثناء الكاتبة
search.addEventListener("input",searchProducts)
btnsearch.addEventListener("click",function(e){
    e.preventDefault()
    searchProducts()
})

// ///////////////////////////////////////////////////////////////
// المفضلة
let favItems = localStorage.getItem("ProductsInFav") 
    ? JSON.parse(localStorage.getItem("ProductsInFav")) 
    : [];

// تفعيل القلوب
function enableFavButtons() {
    let favIcons = document.querySelectorAll(".fav");
    favIcons.forEach((icon, index) => {
        let product = products[index];
        // خلي القلب أحمر لو المنتج موجود أصلاً في المفضلة
        let exists = favItems.some(p => p.id === product.id);
        if (exists) icon.style.color = "red";

        icon.addEventListener("click", function () {
            if (!localStorage.getItem("fname")) {
                window.location = "login.html"; // لو مش عامل لوجين
                return;
            }

            // لو المنتج موجود شيله، لو مش موجود ضيفه
            let exists = favItems.some(p => p.id === product.id);
            if (exists) {
                favItems = favItems.filter(p => p.id !== product.id);
                icon.style.color = "black";
            } else {
                favItems.push(product);
                icon.style.color = "red";
            }

            localStorage.setItem("ProductsInFav", JSON.stringify(favItems));
            displayFavItems();
        });
    });
}
enableFavButtons();

// عرض المفضلة
function displayFavItems() {
    let favList = document.getElementById("favList");
    if (!favList) return;

    favList.innerHTML = "";

    if (favItems.length === 0) {
        favList.innerHTML = "<p>No Favorite Items</p>";
        return;
    }

    favItems.forEach(item => {
        favList.innerHTML += `
            <div class="product-item-fav">
                <img src="${item.imageUrl}" alt="${item.title}" style="width:100px">
                <h4>${item.title}</h4>
                <i class="fas fa-heart text-danger" onclick="removeFromFav(${item.id})"></i>
            </div>
        `;
    });
}

// إزالة عنصر من المفضلة
function removeFromFav(id) {
    favItems = favItems.filter(item => item.id !== id);
    localStorage.setItem("ProductsInFav", JSON.stringify(favItems));
    displayFavItems();
    resetFavIcons();
}

// علشان القلوب تتظبط حسب الحالة
function resetFavIcons() {
    let favIcons = document.querySelectorAll(".fav");
    favIcons.forEach((icon, index) => {
        let product = products[index];
        let exists = favItems.some(p => p.id === product.id);
        icon.style.color = exists ? "red" : "black";
    });
}

// اول ما الصفحة تفتح
displayFavItems();
resetFavIcons();
// ////
