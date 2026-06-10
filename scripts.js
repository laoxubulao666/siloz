(function () {
  var metadata = {
    privacy: {
      en: {
        title: "Siloz Privacy Policy",
        description: "Siloz privacy policy for the current iOS version: on-device recording, on-device analysis, local storage, no automatic audio upload, and no third-party analytics SDK.",
        ogTitle: "Siloz Privacy Policy",
        ogDescription: "Siloz privacy policy for the current iOS version."
      },
      "zh-Hans": {
        title: "Siloz 隐私协议",
        description: "Siloz 当前 iOS 版本的隐私协议：本机录音、本机分析、本机存储，不自动上传录音，不接入第三方统计 SDK。",
        ogTitle: "Siloz 隐私协议",
        ogDescription: "Siloz 当前 iOS 版本的隐私协议。"
      }
    },
    support: {
      en: {
        title: "Siloz Support",
        description: "Siloz support for recording permissions, on-device analysis, privacy settings, data cleanup, and common troubleshooting.",
        ogTitle: "Siloz Support",
        ogDescription: "Troubleshooting for Siloz recording, analysis, privacy settings, and data cleanup."
      },
      "zh-Hans": {
        title: "Siloz 技术支持",
        description: "Siloz 技术支持：录音权限、本机分析、隐私设置、数据清理和常见问题排查。",
        ogTitle: "Siloz 技术支持",
        ogDescription: "Siloz 录音、分析、隐私设置和数据清理的常见问题排查。"
      }
    }
  };

  function preferredLocale() {
    var nav = window.navigator || {};
    var preferred = nav.languages && nav.languages.length ? nav.languages[0] : nav.language || "";
    return /^zh\b/i.test(preferred) ? "zh-Hans" : "en";
  }

  function setMeta(selector, value) {
    var node = document.querySelector(selector);
    if (node) {
      node.setAttribute("content", value);
    }
  }

  var locale = preferredLocale();
  var root = document.documentElement;
  root.dataset.locale = locale;
  root.lang = locale;

  var page = root.dataset.page || "";
  var pageMeta = metadata[page] && metadata[page][locale];
  if (!pageMeta) {
    return;
  }

  document.title = pageMeta.title;
  setMeta('meta[name="description"]', pageMeta.description);
  setMeta('meta[property="og:title"]', pageMeta.ogTitle);
  setMeta('meta[property="og:description"]', pageMeta.ogDescription);
})();
