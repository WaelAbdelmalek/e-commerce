let products = document.querySelector(".products");
let nav = document.querySelector(".nav");
let cartIcon = document.querySelector(".count-element");
let headerCategory = document.querySelector(".header-category");
let search = document.querySelector(".search");
let iconsLeft = document.querySelector(".icons-left");
let cart = document.querySelector(".cart-icon");
cart.addEventListener("click", function () {
  window.open("shoppingCart.html");
});
let submit = document.querySelector(".submit");
let localCart = JSON.parse(localStorage.getItem("cart")) || [];

let active = null;
// ================================================================
async function getData() {
  try {
    let response = await fetch("main.json");
    if (!response.ok) {
      throw new Error("Fill is not found");
    } else {
      let data = await response.json();

      addProduct(data);
      navFun(data);
      submit.addEventListener("mousedown", function () {
        submiteFun(data);
      });
    }
  } catch (err) {
    console.log(err.message);
  }
}
// =========================================================================
getData();
// =========================================================================
headerCategory.textContent = "Explore All Products";
cartIcon.classList.remove("style-count-element");

function addProduct(data) {
  products.innerHTML = "";

  data.forEach((ele) => {
    let variants = Object.entries(ele.variants);

    let product = document.createElement("div");
    product.classList.add("product");
    product.setAttribute("data-id", ele.id);

    let boxImg = document.createElement("div");
    boxImg.classList.add("box-img");
    let img = document.createElement("img");
    img.classList.add("product-img");
    let offer = document.createElement("span");
    offer.classList.add("offer");
    offer.innerHTML = `${ele.discount} % `;
    boxImg.appendChild(img);
    boxImg.appendChild(offer);
    let details = document.createElement("div");
    details.classList.add("details");
    let title = document.createElement("span");
    title.classList.add("title");
    title.innerHTML = ele.title;
    // ================================================================
    let ColorDetails = changeColorProduct(img, variants);

    // ================================================================
    let priceFun = addPrice(ele);
    // ================================================================

    let cartDiv = document.createElement("div");
    cartDiv.classList.add("cart-div");
    let addCart = document.createElement("span");
    addCart.classList.add("add-cart");
    addCart.textContent = "Add to cart";

    // ================================================================
    let Counter = counterFun();
    // ================================================================
    let animation = document.createElement("span");
    animation.classList.add("animation");
    cartDiv.appendChild(addCart);
    cartDiv.appendChild(Counter.countContainer);
    details.appendChild(title);
    details.appendChild(ColorDetails.getColorsProduct());
    details.appendChild(priceFun.price);
    details.appendChild(cartDiv);
    details.appendChild(animation);
    products.appendChild(product);
    product.appendChild(boxImg);
    product.appendChild(details);
    // ================================================================
    addCart.addEventListener("click", () => {
      addCartFun(variants, Counter, ColorDetails, animation, product);
    });
    //
  });
}
// =========================================================================
function addPrice(ele) {
  let price = document.createElement("div");
  price.classList.add("price");
  let priceBefor = document.createElement("span");
  priceBefor.classList.add("price-befor");
  priceBefor.innerHTML = `${ele.price} EGP`;
  let priceAfter = document.createElement("span");
  priceAfter.classList.add("price-after");
  priceAfter.innerHTML = ` ${ele.price - (ele.price * ele.discount) / 100} EGP`;
  price.appendChild(priceBefor);
  price.appendChild(priceAfter);
  return {
    price,
  };
}
// =========================================================================
function navFun(data) {
  nav.innerHTML = "";
  let categories = new Set();
  let categoryCounter = [];
  let allProduct = document.createElement("a");
  allProduct.href = `#all-product`;
  allProduct.textContent = `All `;
  allProduct.classList.add(`All`);
  categories.add(`${allProduct.classList}`);
  data.forEach((ele) => {
    categories.add(ele.category);
  });
  categories.forEach((cat) => {
    let category = document.createElement("a");
    category.href = `#${cat}`;
    category.textContent = `${cat}`;
    category.classList.add(`${cat}`);
    nav.appendChild(category);
    categoryCounter.push(category);
    category.addEventListener("click", function () {
      categoryCounter.forEach((ele) => {
        ele.classList.remove("active");
        this.classList.add("active");
        active = this;
      });
      activeFun(active, data);
    });
  });
  categoryCounter[0].classList.add("active");
}
// ==========================================================================
function counterFun() {
  let counterCount = 0;

  let countContainer = document.createElement("div");
  countContainer.classList.add("count-container");
  let plus = document.createElement("span");
  plus.classList.add("plus");
  plus.textContent = "+";
  plus.addEventListener("click", function () {
    count.innerHTML++;
    counterCount++;
  });
  countContainer.appendChild(plus);
  let count = document.createElement("span");
  count.classList.add("count");
  count.textContent = " 0 ";
  countContainer.appendChild(count);
  let minuse = document.createElement("span");
  minuse.classList.add("minuse");
  minuse.textContent = "-";
  minuse.addEventListener("click", function () {
    if (counterCount > 0) {
      count.innerHTML--;
      counterCount--;
    }
  });
  countContainer.appendChild(minuse);

  return {
    countContainer,
    count,
    getCounterCount: () => counterCount,
    setCounterCount: (value) => (counterCount = value),
  };
}
// ===========================================================================
function cartIconFun() {
  if (localCart.length > 0) {
    cartIcon.classList.add("style-count-element");
  }
}
function existInCart() {
  cartIcon.classList.add("animat");
  setTimeout(() => {
    cartIcon.classList.remove("animat");
  }, 1200);
}
cartIconFun();
function addCartFun(variants, Counter, ColorDetails, animation, product) {
  // ==============================================
  variants.forEach(([color, data]) => {
    if (data.color === ColorDetails.getCurrentColor()) {
      let inStock = data.inStock;
      if (
        inStock > 0 &&
        inStock >= Counter.getCounterCount() &&
        !localCart.some((id) => {
          return id.id === product.getAttribute("data-id");
        })
      ) {
        addDetailsProduct(
          ColorDetails.getCurrentColor(),
          product.getAttribute("data-id"),
          Counter.getCounterCount(),
        );
        console.log(localCart);

        animationFun(Counter, animation);
      } else {
        if (inStock < 0 || inStock <= Counter.getCounterCount()) {
          console.log("is not existed");
          Counter.count.innerHTML = inStock;
          Counter.setCounterCount(inStock);
        } else if (
          localCart.some((id) => {
            return id.id === product.getAttribute("data-id");
          })
        ) {
          existInCart();
          console.log("product is Exist in cart");
        }
      }
    }
  });
}
// else {
// }

function addDetailsProduct(ColorDetails, product, Counter) {
  let obj = {
    color: ColorDetails,
    id: product,
    count: Counter,
  };

  localCart.push(obj);
  localStorage.setItem("cart", JSON.stringify(localCart));
}
// ===========================================================================
function animationFun(Counter, animation) {
  let start = Counter.countContainer.getBoundingClientRect();
  let end = cartIcon.getBoundingClientRect();
  let startX = start.left + start.width / 2;
  let startY = start.top + start.height / 2;
  let endX = end.left + end.width / 2;
  let endY = end.top + end.height / 2;
  animation.style.left = `${startX - 10}px`;
  animation.style.top = `${startY - 10}px`;
  animation.style.transform = "translate(0, 0)";
  animation.style.opacity = "1";
  requestAnimationFrame(() => {
    let x = endX - startX;
    let y = endY - startY;
    animation.style.transform = `translate(${x}px, ${y}px)`;
  });
  setTimeout(() => {
    cartIcon.classList.add("style-count-element");
    animation.style.opacity = "0";
  }, 800);
  setTimeout(() => {
    animation.style.left = `${startX - 10}px`;
    animation.style.top = `${startY - 10}px`;
    animation.style.transform = "translate(0, 0)";
  }, 1000);
}
// ===========================================================================
function changeColorProduct(img, variants) {
  let colorsProduct = document.createElement("div");
  colorsProduct.classList.add("colors-product");
  img.src = variants[0][1].img;
  let defultColor = variants[0][0];
  let currentColor = defultColor;
  variants.forEach(([color, data]) => {
    let colorProduct = document.createElement("span");
    colorProduct.style.backgroundColor = color;
    colorProduct.addEventListener("click", function () {
      if (data.color === color) {
        img.src = data.img;
        currentColor = data.color;
        defultColor = null;
      }
    });
    colorsProduct.appendChild(colorProduct);
  });
  return {
    getCurrentColor: () => currentColor,
    getColorsProduct: () => colorsProduct,
  };
}
// ===========================================================================
let mainColors = document.querySelectorAll(".colors span");
mainColors.forEach((color) => {
  color.addEventListener("click", function () {
    changeMainColor(this);
  });
});
function changeMainColor(color) {
  document.documentElement.style.setProperty(
    "--primColor",
    getComputedStyle(color).backgroundColor,
  );
}
function activeFun(active, data) {
  headerCategory.textContent = ` ${active.classList[0]}s Section`;

  if (active.classList[0] != "All") {
    products.innerHTML = "";
    active.classList.remove("active");
    let arr = data.filter((ele) => {
      return ele.category === active.classList[0];
    });
    active.classList.add("active");
    addProduct(arr);
  } else {
    addProduct(data);
  }
}
search.addEventListener("focus", showSubmite);
function showSubmite() {
  iconsLeft.style.display = "none";
  submit.style.display = "inline";
}
search.addEventListener("blur", hidSubmite);
function hidSubmite() {
  iconsLeft.style.display = "block";
  submit.style.display = "none";
}

function submiteFun(data) {
  let value = search.value;
  let arr = data.filter((ele) => {
    return (
      ele.category.toLowerCase().includes(value.toLowerCase()) ||
      ele.title.toLowerCase().includes(value.toLowerCase())
    );
  });
  if (arr.length > 0) {
    headerCategory.textContent = `Results For ${search.value}`;
    search.value = "";
  } else {
    headerCategory.textContent = `Not Found Products`;
  }
  addProduct(arr);
}
