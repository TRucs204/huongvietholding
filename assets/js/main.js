var App = {
  sliderBanner: function () {
    $(".slick_slider_banner").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      dots: true,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 3000,
      pauseOnFocus: false,
      pauseOnHover: false,
      appendDots: jQuery(".dot_banner .dot"),
    });
  },
  sliderYear: function () {
    $(".year ").slick({
      slidesToShow: 7,
      slidesToScroll: 1,
      asNavFor: ".result_year, .data-text-year",
      dots: false,
      focusOnSelect: true,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: true,
            dots: false,
            swipe: false,
          },
        },
      ],
    });
  },
  sliderMilestone: function () {
    $(".result_year").slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      nextArrow: jQuery(".rollback .arrow-right"),
      prevArrow: jQuery(".rollback .arrow-left"),
      fade: true,
      asNavFor: ".year, .data-text-year",
    });
    $(".data-text-year").slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      draggable: false,
      fade: true,
      asNavFor: ".year, .result_year",
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: false,
            fade: true,
          },
        },
      ],
    });
    $(".project .slider").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      dots: true,
      arrows: false,
      // autoplay: true,
      // autoplaySpeed: 3000,
      pauseOnFocus: false,
      pauseOnHover: false,
      appendDots: jQuery(".box_dot .dot"),
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: true,
            dots: true,
            arrows: false,
          },
        },
      ],
    });
  },
  sliderCareers: function () {
    $(".slider_life").slick({
      dots: true,
      infinite: true,
      speed: 300,
      slidesToShow: 5,
      appendDots: jQuery(".box_dot .dot"),
      variableWidth: true,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            infinite: true,
            dots: true,
            arrows: false,
            variableWidth: false,
          },
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: true,
            dots: true,
            arrows: false,
            variableWidth: false,
          },
        },
      ],
    });
  },
  sliderDetailProject: function () {
    $(".slider_partner").slick({
      dots: true,
      infinite: true,
      arrows: false,
      speed: 300,
      slidesToShow: 1,
      appendDots: jQuery(".box_dot .dot"),
    });
  },
  gsapSplitText: function () {
    let split_opacity_char = SplitText.create(".opacity_char", {
      type: "words, chars",
    });

    gsap.from(split_opacity_char.chars, {
      scrollTrigger: {
        trigger: ".opacity_char",
        start: "20% 80%",
        end: "50% 60%",
        scrub: true,
        markers: false,
      },
      duration: 0.5,
      opacity: 0,
      stagger: 0.05,
    });
  },
  handleClickMenu: function () {
    $(".openbtn").click(function () {
      $(this).toggleClass("active");
      $(".close-menu").toggleClass("active");
      $(".menu-mobile").toggleClass("active");
    });
    $(".close-menu").click(function () {
      $(".menu-mobile").toggleClass("active");
      $(".close-menu").toggleClass("active");
    });
  },

  handleScrollMenu: function () {
    $(window).on("scroll", function () {
      if (jQuery(this).scrollTop() > 10) {
        jQuery("header").addClass("active");
        jQuery(".hamburger").addClass("active");
      } else {
        jQuery("header").removeClass("active");
        jQuery(".hamburger").removeClass("active");
      }
    });
  },
  handleClickPopup: function () {
    jQuery(".leader .item").click(function () {
      jQuery(".popup").addClass("active");
      jQuery(".close_popup").addClass("active");
    });
    jQuery(".popup i").click(function () {
      jQuery(".popup").removeClass("active");
      jQuery(".close_popup").removeClass("active");
    });
    jQuery(".close_popup").click(function () {
      jQuery(".popup").removeClass("active");
      jQuery(this).removeClass("active");
    });
  },
  handleClicktab: function () {
    jQuery(".tab .item a").click(function (e) {
      e.preventDefault();
      jQuery(".tab .item ").removeClass("active");
      jQuery(this).closest(".item").addClass("active");
    });
  },
  handleClickYear: function () {
    jQuery(".year  div").click(function () {
      {
        jQuery(".year div").removeClass("active");
        jQuery(this).addClass("active");
      }
    });
  },
  filter: function () {
    jQuery(".filter .col-lg-3").click(function () {
      {
        jQuery(".filter .col-lg-3").removeClass("active");
        jQuery(this).addClass("active");
      }
    });

    jQuery(".filter .title").click(function () {
      jQuery(".filter .title").removeClass("active");
      jQuery(this).addClass("active");
    });

    //

    $(".filter .col-lg").on("click", function () {
      var filter = $(this).data("filter");
      $(".slider").slick("slickUnfilter");
      $(".slider").slick("slickFilter", filter).slick("refresh");
      if (filter == ".all") {
        $(".slider").slick("slickUnfilter");
      }
    });
  },

  handleClickApplyCv: function () {
    jQuery(".career_opportunity .btn_link a").click(function (e) {
      e.preventDefault();
      jQuery(".career_opportunity .popup").addClass("active");
    });
    jQuery(".file_").on("change", function () {
      const fileName = $(this).val().split("\\").pop();
      jQuery(".box_content .name").text(fileName);
    });
  },
  checkGsap: function () {
    console.log("gsap", !!window.gsap, "ScrollTrigger", !!window.ScrollTrigger);
  },
  aos: function () {
    AOS.refresh();
  },
};

jQuery(document).ready(function () {
  App.sliderBanner();
  App.sliderYear();
  App.sliderMilestone();
  App.sliderCareers();
  App.sliderDetailProject();
  App.handleClickMenu();
  App.handleScrollMenu();
  App.handleClickPopup();
  App.handleClicktab();
  App.handleClickYear();
  App.filter();
  App.handleClickApplyCv();
  App.checkGsap();
  App.aos();
});
