document.addEventListener("DOMContentLoaded", () => {
  // Lấy dữ liệu từ query params
  const params = new URLSearchParams(window.location.search);
  const productCode = params.get("productCode");
  const lotCode = params.get("lotCode");

  const productCodes = document.getElementsByClassName("print-product-code");
  const lotCodes = document.getElementsByClassName("print-lot-code");
  const qrcodes = document.getElementsByClassName("qrcode");

  Array.from(productCodes).forEach((item) => {
    item.textContent = productCode || "N/A";
  });
  Array.from(lotCodes).forEach((item) => {
    item.textContent = lotCode || "N/A";
  });
  Array.from(qrcodes).forEach((item) => {
    // Tạo QRcode
    var qrcode = new QRCode(item, {
      width: 30,
      height: 30,
      useSVG: true,
    });
    qrcode.makeCode(productCode + "-" + lotCode);
  });

  // Tự động in sau khi tải trang
  window.print();
});

// Lắng nghe sự kiện thoát popup print
// và đóng tab hiện tại

window.addEventListener("afterprint", () => {
  console.log("Cửa sổ in đã đóng!");
  chrome.tabs.getCurrent((tab) => {
    chrome.tabs.remove(tab.id);
  });
});
