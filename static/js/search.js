(() => {
  const trigger = document.querySelector(".site-search-trigger");
  const dialog = document.querySelector(".site-search-dialog");
  const input = document.querySelector("#site-search-input");
  const results = document.querySelector("#site-search-results");
  const status = document.querySelector(".site-search-status");
  const script = document.currentScript;

  if (!trigger || !dialog || !input || !results || !status || !script) return;

  let indexPromise;
  const normalize = (value) => value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase();

  const getIndex = () => {
    if (!indexPromise) {
      indexPromise = fetch(script.dataset.index)
        .then((response) => {
          if (!response.ok) throw new Error(`Search index request failed: ${response.status}`);
          return response.json();
        });
    }
    return indexPromise;
  };

  const renderResults = async () => {
    const query = normalize(input.value.trim());
    results.replaceChildren();
    status.textContent = "";
    if (!query) return;

    try {
      const pages = await getIndex();
      const terms = query.split(/\s+/).filter(Boolean);
      const matches = pages.filter((page) => {
        const searchableText = normalize(`${page.title} ${page.content}`);
        return terms.every((term) => searchableText.includes(term));
      }).slice(0, 10);

      status.textContent = matches.length
        ? `${matches.length} ${matches.length === 1 ? input.dataset.resultOne : input.dataset.resultMany}`
        : status.dataset.noResults;

      for (const page of matches) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = page.url;
        link.textContent = page.title;
        item.append(link);
        results.append(item);
      }
    } catch (error) {
      console.error("Unable to search the site.", error);
      status.textContent = status.dataset.unavailable;
    }
  };

  trigger.addEventListener("click", () => {
    dialog.showModal();
    input.focus();
  });
  input.addEventListener("input", renderResults);
})();
