console.log("Client assets loaded");

// Carts
// Neu chua co gio hang trong localStorage thi tao gio hang moi cho nguoi dung
const cart = localStorage.getItem("cart");

if (!cart) {
  localStorage.setItem("cart", JSON.stringify([]));
}

// Them tour vao cart
const formAddToCart = document.querySelector("#form-add-to-cart");

if (formAddToCart) {
  formAddToCart.addEventListener("submit", (event) => {
    // Chan form reload trang de xu ly bang JavaScript
    event.preventDefault();

    // Lay so luong nguoi dung nhap trong input name="quantity"
    const quantity = parseInt(event.target.elements.quantity.value, 10);

    // Lay id tour duoc gan san trong the form qua data-tour-id
    const tourId = parseInt(formAddToCart.getAttribute("data-tour-id"), 10);

    // Chi them vao gio khi id hop le va so luong lon hon 0
    if (tourId > 0 && quantity > 0) {
      // Doc gio hang hien tai trong localStorage
      const currentCart = JSON.parse(localStorage.getItem("cart"));

      // Kiem tra tour da ton tai trong gio hang chua
      const existIndex = currentCart.findIndex((item) => item.tourId === tourId);

      if (existIndex >= 0) {
        // Neu da co roi thi cong them so luong
        currentCart[existIndex].quantity += quantity;
      } else {
        // Neu chua co thi them moi mot phan tu vao gio hang
        currentCart.push({
          tourId: tourId,
          quantity: quantity,
        });
      }

      // Luu lai gio hang sau khi cap nhat
      localStorage.setItem("cart", JSON.stringify(currentCart));
    }
  });
}

const thumbsSwiperElement = document.querySelector(".mySwiper");
const mainSwiperElement = document.querySelector(".mySwiper2");

if (thumbsSwiperElement && mainSwiperElement && typeof Swiper !== "undefined") {
  const swiper = new Swiper(".mySwiper", {
    spaceBetween: 10,
    slidesPerView: 3,
    freeMode: true,
    watchSlidesProgress: true,
  });

  new Swiper(".mySwiper2", {
    spaceBetween: 10,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    thumbs: {
      swiper,
    },
  });
}
