/**
 * Only used while developing (never on the live site).
 * Browser extensions (Urban VPN Proxy, MozBar and others) write attributes and classes into the
 * page before React starts, and Next.js then shows a red "hydration" error that is not ours.
 * This puts each element back as the server sent it, but only until React takes that element
 * over, so genuine errors in our own code still show. It also takes out script tags that
 * extensions add to the page (the extension itself keeps working).
 */
export const undoExtensionChanges = `
(function () {
  function ownedByReact(el) {
    return Object.keys(el).some(function (k) { return k.indexOf("__reactFiber$") === 0; });
  }
  function removeInjected(node) {
    if (node.nodeName === "SCRIPT" && /^[a-z-]+-extension:/.test(node.getAttribute("src") || "")) node.remove();
  }
  document.querySelectorAll("script").forEach(removeInjected);
  var observer = new MutationObserver(function (changes) {
    changes.forEach(function (c) { c.addedNodes.forEach(removeInjected); });
    // Newest first, so the oldest (original) value is the one that stays
    for (var i = changes.length - 1; i >= 0; i--) {
      if (changes[i].type !== "attributes") continue;
      var el = changes[i].target, name = changes[i].attributeName, old = changes[i].oldValue;
      if (el === document.documentElement || !document.body || !document.body.parentNode) continue;
      if (!document.body.contains(el) || ownedByReact(el)) continue;
      if (old === null) el.removeAttribute(name);
      else el.setAttribute(name, old);
    }
    observer.takeRecords(); // ignore the changes we just made ourselves
  });
  observer.observe(document.documentElement, { attributes: true, attributeOldValue: true, childList: true, subtree: true });
  // Stop once the page has started, so nothing keeps running in the background
  window.addEventListener("load", function () {
    setTimeout(function () { observer.disconnect(); }, 10000);
  });
})();
`;
