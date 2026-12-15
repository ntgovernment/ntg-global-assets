$('.owl-carousel').owlCarousel({
  loop: false,
  margin: 10,
  nav: true,
  lazyLoad: true,
  pagination: false,
  navContainer: '#carousel-nav',
  navText: [
    $('.oc-prev'),
    $('.oc-next')
  ],
  responsive: {
    0: { items: 1 },
    576: { items: 2 },
    768: { items: 3 }
  }
});
