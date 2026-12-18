(() => {
  const $ = window.jQuery;
  if (!$?.fn?.slick) return;

  const mobile = window.matchMedia('(max-width: 750px)');
  const selector = '[data-theme-slick]';

  function sync(root, unload = false) {
    root.querySelectorAll(selector).forEach((slider) => {
      const initialized = slider.classList.contains('slick-initialized');
      if (unload || (slider.classList.contains('logo-list') && !mobile.matches)) {
        if (initialized) $(slider).slick('unslick');
        return;
      }
      if (initialized) return;

      const options = JSON.parse(slider.dataset.themeSlick);
      if (options.arrows) {
        const container = slider.closest('.image-slider');
        options.prevArrow = container.querySelector('.slider-arrow-prev');
        options.nextArrow = container.querySelector('.slider-arrow-next');
      }
      $(slider).slick(options);
    });
  }

  sync(document);
  mobile.addEventListener('change', () => sync(document));
  if (window.Shopify?.designMode) {
    document.addEventListener('shopify:section:load', (event) => sync(event.target));
    document.addEventListener('shopify:section:unload', (event) => sync(event.target, true));
    document.addEventListener('shopify:section:reorder', (event) => {
      event.target.querySelectorAll('.slick-initialized[data-theme-slick]').forEach((slider) => {
        $(slider).slick('setPosition');
      });
    });
  }
})();
