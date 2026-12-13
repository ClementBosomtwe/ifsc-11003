
$(document).ready(function() {

    // Main image slider
    $('.slider-for').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        fade: true,
        asNavFor: '.slider-nav',
        speed: 500,
        cssEase: 'linear',
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true,
        pauseOnFocus: true,
        instructionsText: 'Changing this current slide will update the thumbnail carousel.',
        regionLabel: 'Main image carousel'
    });

    // Thumbnail navigation slider
    $('.slider-nav').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        asNavFor: '.slider-for',
        dots: true,
        centerMode: true,
        focusOnSelect: true,
        arrows: true,
        instructionsText: 'Selecting a thumbnail will update the main image carousel.',
        regionLabel: 'Thumbnail carousel'
    });

});
