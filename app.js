(function () {
  const root = document.getElementById("deals");
  if (!root) return;

  const deals = Array.isArray(window.REFERUSA_DEALS) ? window.REFERUSA_DEALS : [];

  function text(el, value) {
    el.textContent = value;
    return el;
  }

  function el(tag, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function renderDeal(deal) {
    const live = deal.status === "live" && typeof deal.url === "string" && deal.url.trim() !== "";
    const article = el("article", live ? "deal deal--live" : "deal deal--soon");
    article.id = deal.id || undefined;

    const top = el("div", "deal-top");
    top.appendChild(text(el("span", live ? "badge badge-live" : "badge badge-soon"), live ? "Live" : "Coming soon"));
    if (deal.category) top.appendChild(text(el("span", "cat"), deal.category));
    article.appendChild(top);

    article.appendChild(text(el("h2"), deal.name || "Deal"));

    if (live && deal.offer) article.appendChild(text(el("p", "offer"), deal.offer));
    if (deal.blurb) article.appendChild(text(el("p", "blurb"), deal.blurb));
    if (deal.investment) article.appendChild(text(el("p", "note"), "This is not financial advice."));

    if (live) {
      const link = el("a", "cta");
      link.href = deal.url;
      link.rel = "sponsored noopener noreferrer";
      link.target = "_blank";
      text(link, "View the offer");
      article.appendChild(link);
    }

    return article;
  }

  root.textContent = "";
  if (!deals.length) {
    root.appendChild(text(el("p"), "No deals are listed yet."));
    return;
  }
  deals.forEach(function (deal) {
    root.appendChild(renderDeal(deal));
  });
})();
