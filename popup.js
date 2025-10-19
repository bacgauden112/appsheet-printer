document.addEventListener("DOMContentLoaded", async function () {
  // Lấy dữ liệu lưu trong storage
  chrome.storage.local.get(["productCode", "lotCode", "qrcode"], (data) => {
    document.getElementById("product-code").textContent =
      data.productCode || "N/A";
    document.getElementById("lot-code").textContent = data.lotCode || "N/A";
    document.getElementById("qrcode").src = data.qrcode || "N/A";
  });

  // Khi bấm nút "In"
  document.getElementById("print-button").addEventListener("click", () => {
    chrome.tabs.create({ url: "print.html" });
  });
});
