(() => {
  const language = window.location.pathname.includes("/zh-Hant/")
    ? "zh-Hant"
    : "en";
  const navigation = document.querySelector(
    ".md-nav--primary > .md-nav__list"
  );

  if (!navigation) {
    return;
  }

  const sections = navigation.querySelectorAll(
    ":scope > .md-nav__item--nested"
  );

  for (const section of sections) {
    const heading = section.querySelector(":scope > label.md-nav__link");
    const isChinese = heading?.textContent.includes("繁體中文") ?? false;
    const sectionLanguage = isChinese ? "zh-Hant" : "en";
    const visible = sectionLanguage === language;

    section.hidden = !visible;
    section.style.display = visible ? "" : "none";

    if (!visible) {
      continue;
    }

    const toggle = section.querySelector(":scope > .md-nav__toggle");
    const nestedTitle = section.querySelector(
      ":scope > nav.md-nav > label.md-nav__title"
    );
    const nestedNavigation = section.querySelector(":scope > nav.md-nav");

    if (toggle) {
      toggle.checked = true;
    }

    if (heading) {
      heading.hidden = true;
      heading.style.display = "none";
    }

    if (nestedTitle) {
      nestedTitle.hidden = true;
      nestedTitle.style.display = "none";
    }

    if (nestedNavigation) {
      nestedNavigation.removeAttribute("aria-labelledby");
      nestedNavigation.setAttribute(
        "aria-label",
        language === "zh-Hant" ? "文件" : "Articles"
      );
    }
  }
})();
