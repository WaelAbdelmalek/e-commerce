let localCart = JSON.parse(localStorage.getItem("cart")) || [];
let productsCart = document.querySelector(".products-cart");
let totalPrice = document.querySelector(".total-price span");
async function getData() {
  try {
    let response = await fetch("main.json");
    if (!response.ok) {
      throw new Error("Fill is not found");
    } else {
      let data = await response.json();
      DataWanted(data);
    }
  } catch (err) {
    let endPrice = 0;
    totalPrice.innerHTML = endPrice;
    productsCart.innerHTML = "";
    let wrong = document.createElement("p");
    wrong.textContent =
      "⚠️ Something went wrong We couldn't load your cart.Please try again.";
    productsCart.appendChild(wrong);
  }
}
getData();
function DataWanted(data) {
  endPrice = 0;
  totalPrice.innerHTML = endPrice;
  productsCart.innerHTML = "";
  if (localCart.length > 0) {
    localCart.forEach((ele) => {
      let currentProduct = data.find((item) => {
        return item.id === Number(ele.id);
      });
      let productCart = document.createElement("div");
      productCart.classList.add("product-cart");

      let imgBox = document.createElement("div");
      imgBox.classList.add("img-box");
      let imgSpan = document.createElement("span");
      imgSpan.classList.add("img");
      let img = document.createElement("img");
      img.src = currentProduct.defaultImg;
      imgSpan.appendChild(img);
      imgBox.appendChild(imgSpan);
      let priceFun = addPrice(currentProduct);
      let countContainer = document.createElement("div");
      countContainer.classList.add("count-container");
      let count = document.createElement("span");
      count.classList.add("count");
      count.textContent = ele.count;
      let plus = document.createElement("span");
      plus.classList.add("plus");
      plus.textContent = "+";
      let counterCount = ele.count;
      endPrice += priceFun.actualPrice * counterCount;
      totalPrice.innerHTML = endPrice;

      plus.addEventListener("click", function () {
        console.log(localCart);
        count.innerHTML++;
        counterCount++;
        ele.count++;
        localStorage.setItem("cart", JSON.stringify(localCart));
        endPrice += priceFun.actualPrice;
        totalPrice.innerHTML = endPrice;
      });

      let minuse = document.createElement("minuse");
      minuse.classList.add("minuse");
      minuse.textContent = "-";

      minuse.addEventListener("click", function () {
        if (counterCount > 0) {
          count.innerHTML--;
          counterCount--;
          endPrice -= priceFun.actualPrice;
          totalPrice.innerHTML = endPrice;
          ele.count--;
          localStorage.setItem("cart", JSON.stringify(localCart));
        }
      });

      countContainer.appendChild(plus);
      countContainer.appendChild(count);
      countContainer.appendChild(minuse);
      imgBox.appendChild(countContainer);

      let detailsProdact = document.createElement("div");
      detailsProdact.classList.add("details-product");

      let desc = document.createElement("p");
      desc.classList.add("description");
      desc.textContent = currentProduct.description;
      detailsProdact.appendChild(desc);

      let variants = Object.entries(currentProduct.variants);

      variants.forEach(([color, data]) => {
        if (ele.color === data.color) {
          img.src = data.img;
        }
      });

      let colorsProduct = document.createElement("div");
      colorsProduct.classList.add("colors-product");
      let colorText = document.createElement("span");
      colorText.textContent = "Color : ";
      colorsProduct.appendChild(colorText);

      let StockStatus = document.createElement("span");
      StockStatus.classList.add("stock-status");
      detailsProdact.appendChild(StockStatus);

      variants.forEach(([color, data]) => {
        let colorProduct = document.createElement("span");
        colorProduct.style.backgroundColor = color;
        colorsProduct.appendChild(colorProduct);
        let inStock = 0;

        colorProduct.addEventListener("click", function () {
          if (data.color === color) {
            img.src = data.img;
            ele.color = data.color;
            console.log(localCart);
            localStorage.setItem("cart", JSON.stringify(localCart));

            currentColor = data.color;
            inStock = data.inStock;
            if (inStock > 0 && inStock > count.innerHTML) {
              StockStatus.innerHTML = "in Stock";
            } else {
              StockStatus.innerHTML = "not exist";
            }
          }
        });
        function inStockFun() {
          if (ele.color == data.color) {
            inStock = data.inStock;
            if (inStock > 0 && inStock >= Number(count.innerHTML)) {
              StockStatus.innerHTML = "in Stock";
            } else {
              StockStatus.innerHTML = "not exist";
            }
          }
        }
        inStockFun();
        plus.addEventListener("click", inStockFun);
        minuse.addEventListener("click", inStockFun);
      });

      detailsProdact.appendChild(colorsProduct);
      detailsProdact.appendChild(priceFun.price);

      let company = document.createElement("span");
      company.classList.add("company");
      company.innerHTML = `Sold by <span>${currentProduct.company}</span>`;

      let reverse = document.createElement("span");
      reverse.classList.add("reverse");
      reverse.innerHTML = `reverse in <span>${currentProduct.reverse} days</span>`;

      let deleteOrLetter = document.createElement("div");
      deleteOrLetter.classList.add("delete-or-latter");
      let Delete = document.createElement("span");
      Delete.classList.add("delete");
      Delete.textContent = "delete";
      Delete.setAttribute("data-id", currentProduct.id);
      Delete.addEventListener("click", function () {
        let id = Number(this.dataset.id);

        localCart = localCart.filter((ele) => {
          return id !== Number(ele.id);
        });
        localStorage.setItem("cart", JSON.stringify(localCart));
        getData();
      });
      let saveLatter = document.createElement("span");
      saveLatter.classList.add("save-latter");
      saveLatter.textContent = "save latter";

      detailsProdact.appendChild(company);
      detailsProdact.appendChild(reverse);
      deleteOrLetter.appendChild(Delete);
      deleteOrLetter.appendChild(saveLatter);
      detailsProdact.appendChild(deleteOrLetter);
      productCart.appendChild(imgBox);
      productCart.appendChild(detailsProdact);
      productsCart.appendChild(productCart);
    });
  } else {
    let empty = document.createElement("p");
    empty.textContent = "Cart is Empty";
    productsCart.appendChild(empty);
  }
}

function addPrice(currentProduct) {
  let price = document.createElement("div");
  price.classList.add("price");
  let priceBefor = document.createElement("span");
  priceBefor.classList.add("price-befor");
  priceBefor.innerHTML = `${currentProduct.price} EGP`;
  let priceAfter = document.createElement("span");
  priceAfter.classList.add("price-after");
  priceAfter.innerHTML = ` ${currentProduct.price - (currentProduct.price * currentProduct.discount) / 100} EGP`;
  price.appendChild(priceBefor);
  price.appendChild(priceAfter);
  let actualPrice =
    currentProduct.price -
    (currentProduct.price * currentProduct.discount) / 100;
  return {
    price,
    actualPrice,
  };
}
