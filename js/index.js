const buttons = document.querySelectorAll(".product button");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Đã thêm sản phẩm vào giỏ hàng!");
  });
});
