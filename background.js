chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension installed!");
});

// Lắng nghe URL thay đổi và lấy dữ liệu từ query params
chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    const url = new URL(details.url);
    const params = new URLSearchParams(url.search);
    const productCode = params.get("productCode");
    const lotCode = params.get("lotCode");

    if (url.hostname === "local.anhdq") {
      console.log("Captured request from AppSheet:", details.url);
      // Xử lý gọi sang trang in
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs.length > 0) {
          const currentTabId = tabs[0].id; // Lấy tab hiện tại
          chrome.tabs.create(
            {
              // Mở tab mới
              url: chrome.runtime.getURL(
                `print.html?productCode=${productCode}&lotCode=${lotCode}`
              ),
            },
            (newTab) => {
              if (newTab) {
                chrome.tabs.remove(currentTabId); // Đóng tab cũ
                // setTimeout(() => chrome.tabs.remove(currentTabId), 500);
              }
            }
          );
        }
      });
      // chrome.tabs.create({
      //   url: chrome.runtime.getURL(
      //     `print.html?productCode=${productCode}&lotCode=${lotCode}`
      //   ),
      // });
    }
  },
  { urls: ["<all_urls>"] },
  ["requestBody"]
);
