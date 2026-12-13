
// FAQ accordion functionality
const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach((button) => {
    button.addEventListener("click", () => {

        // Check whether the clicked question is already expanded
        const isExpanded =
            button.getAttribute("aria-expanded") === "true";

        // Close all FAQ answers first
        faqButtons.forEach((otherButton) => {

            const otherAnswerId =
                otherButton.getAttribute("aria-controls");

            const otherAnswer =
                document.getElementById(otherAnswerId);

            otherButton.setAttribute("aria-expanded", "false");

            if (otherAnswer) {
                otherAnswer.hidden = true;
            }

        });

        // Open the clicked answer only if it was previously closed
        if (!isExpanded) {

            const answerId =
                button.getAttribute("aria-controls");

            const answer =
                document.getElementById(answerId);

            if (answer) {
                button.setAttribute("aria-expanded", "true");
                answer.hidden = false;
            }

        }

    });
});


/* 2. SLICK IMAGE CAROUSEL
   FADE + SLIDER SYNCING
*/

// Check whether jQuery is available
if (typeof jQuery !== "undefined") {

    $(document).ready(function() {

        // Check whether the main and thumbnail sliders exist
        if ($(".slider-for").length > 0 && $(".slider-nav").length > 0) {

            // Count the images in the thumbnail slider
            const numberOfSlides = $(".slider-nav").children().length;

            // Show no more than three thumbnails at a time
            const thumbnailsToShow = Math.min(3, numberOfSlides);

            // Main image slider
            $(".slider-for").slick({

                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: true,
                fade: true,
                asNavFor: ".slider-nav",
                speed: 5,
                cssEase: 'linear',
                autoplay: true,
                autoplaySpeed: 6000,
                pauseOnHover: true,
                pauseOnFocus: true,
                instructionsText: 'Changing this current slide will update the thumbnail carousel.',
                regionLabel: 'Main image carousel'

            });


            // Thumbnail navigation slider
            $(".slider-nav").slick({

                slidesToShow: thumbnailsToShow,
                slidesToScroll: 1,
                asNavFor: '.slider-for',
                dots: true,
                centerMode: true,
                focusOnSelect: true,
                arrows: true,
                instructionsText: 'Selecting a thumbnail will update the main image carousel.',
                regionLabel: 'Thumbnail carousel'

            });

        }

    });

}