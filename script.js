
/* ==================================================
   RL ARCHITECTURE — MAIN JAVASCRIPT
   Personal Portfolio Website

   CONTENTS
   --------------------------------------------------
   01. Scroll Reveal Animations
   02. Image Download Deterrents
   03. Project Category Filtering
   04. INDIVIDUAL PROJECT IMAGE VIEWER
   05. Project Hero Slideshow
   06. Shared Navigation

   EDITING NOTES
   --------------------------------------------------
   - HTML controls website content and structure.
   - CSS controls appearance and layout.
   - JavaScript controls interactive behaviour.
   - Comments do not affect website functionality.
   - Class names must match the HTML and CSS files.
   ================================================== */


/* ==================================================
   01. SCROLL REVEAL ANIMATIONS

   Gradually reveals portfolio cards as they enter
   the visitor's visible screen area.

   Works together with Section 09 of style.css.

   Accessibility:
   Animations are disabled when visitors have enabled
   reduced motion in their device settings.

   Content remains visible if JavaScript is disabled.
   ================================================== */


/* Check whether the browser supports scroll detection
   and whether the visitor allows animations. */

if (
    'IntersectionObserver' in window &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
) {

    /* Create an observer to detect when project cards
       enter the visible area of the screen. */

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            /* Reveal the card when it enters the screen. */

            if (entry.isIntersecting) {

                entry.target.classList.add('visible');

                /* Stop observing after the first reveal.
                   This prevents repeated animations. */

                observer.unobserve(entry.target);
            }

        });

    }, {

        /* EDIT HERE: Animation trigger point

           0.1 = approximately 10% of the card visible
           0.3 = approximately 30% of the card visible
           0.5 = approximately 50% of the card visible

           Lower values trigger the animation earlier.
        */

        threshold: 0.1

    });


    /* Apply scroll animations to all elements
       using the "tile" class. */

    document.querySelectorAll('.tile').forEach(tile => {

        tile.classList.add('reveal');

        observer.observe(tile);

    });

}


/* ==================================================
   02. IMAGE DOWNLOAD DETERRENTS

   Discourages visitors from casually downloading
   or dragging portfolio images.

   Applies to all images across the website.

   IMPORTANT:
   These functions do not provide complete copyright
   protection. Images can still be accessed through
   browser developer tools or screenshots.

   Additional image selection and dragging settings
   are located in Section 14.2 of style.css.
   ================================================== */


/* --------------------------------------------------
   02.1 DISABLE IMAGE RIGHT-CLICK MENU

   Prevents the standard browser context menu
   when a visitor right-clicks an image.

   Right-clicking other website content is unaffected.
   -------------------------------------------------- */

document.addEventListener('contextmenu', function(event) {

    if (event.target.closest('img')) {

        event.preventDefault();

    }

});


/* --------------------------------------------------
   02.2 DISABLE IMAGE DRAGGING

   Prevents visitors from dragging an image
   directly from the website.
   -------------------------------------------------- */

document.addEventListener('dragstart', function(event) {

    if (event.target.closest('img')) {

        event.preventDefault();

    }

});


/* ==================================================
   03. PROJECT CATEGORY FILTERING

   Allows visitors to filter projects by category.

   Currently used on the Architecture page.

   This function can also support future portfolio
   pages that use the same HTML class structure.

   HTML CONNECTIONS
   --------------------------------------------------
   .portfolio-gallery = gallery container
   .filter-button     = category selection button
   .project-card      = individual project
   data-filter        = category selected by visitor
   data-category      = category assigned to project

   ARCHITECTURE CATEGORIES
   --------------------------------------------------
   all         = All Projects
   design      = Architectural Design
   technical   = Technical Documentation
   exploration = Hands-on & Fabrication

   Visual styling is controlled by Sections 15.2
   and 15.3 of style.css.
   ================================================== */


/* Find each portfolio gallery on the current page.
   Each gallery is handled independently. */

document.querySelectorAll('.portfolio-gallery').forEach(function(gallery) {


    /* --------------------------------------------------
       03.1 IDENTIFY FILTER BUTTONS AND PROJECT CARDS
       -------------------------------------------------- */

    const filterButtons = gallery.querySelectorAll('.filter-button');

    const projectCards = gallery.querySelectorAll('.project-card');


    /* --------------------------------------------------
       03.2 DETECT FILTER SELECTION
       Runs whenever a visitor clicks a category button.
       -------------------------------------------------- */

    filterButtons.forEach(function(button) {

        button.addEventListener('click', function() {


            /* Read the selected category from the
               button's data-filter attribute. */

            const selectedCategory = button.dataset.filter;


            /* ------------------------------------------
               03.3 UPDATE ACTIVE FILTER APPEARANCE

               Remove the active state from all buttons,
               then activate the selected button.

               CSS controls the underline and text colour.
               ------------------------------------------ */

            filterButtons.forEach(function(item) {

                item.classList.remove('active');

                /* Accessibility: mark button as inactive. */

                item.setAttribute('aria-pressed', 'false');

            });


            /* Highlight the selected category button. */

            button.classList.add('active');

            /* Accessibility: mark button as selected. */

            button.setAttribute('aria-pressed', 'true');


            /* ------------------------------------------
               03.4 SHOW OR HIDE PROJECT CARDS

               If "all" is selected, show every project.

               Otherwise, show only projects whose
               data-category matches the selected filter.

               The original HTML project order is preserved.
               ------------------------------------------ */

            projectCards.forEach(function(card) {

                const matches = selectedCategory === 'all' ||
                    card.dataset.category === selectedCategory;


                /* Matching project = visible
                   Non-matching project = hidden */

                card.hidden = !matches;

            });

        });

    });

});


/* ==================================================
   04. INDIVIDUAL PROJECT IMAGE VIEWER
   Enhances image links with a fullscreen-style dialog.
   Original links still work if JavaScript is unavailable.
   ================================================== */

(function () {
    const links = document.querySelectorAll('.case-image-link');

    /* Enable image enlargement only for Re-Industrialisation */

    const allowZoom =
        window.location.pathname.endsWith('/re-industrialisation.html');

    if (!allowZoom) {

        document.documentElement.classList.add('no-project-zoom');

        links.forEach(link => {
            link.removeAttribute('href');
            link.removeAttribute('target');
            link.removeAttribute('rel');
            link.removeAttribute('aria-label');
        });

        return;

    }

    if (!links.length || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;

    const dialog = document.createElement('dialog');

    dialog.className = 'case-image-dialog';
    dialog.setAttribute('aria-label', 'Enlarged architectural image');

    dialog.innerHTML = `<div class="case-viewer-bar">
        <span class="case-viewer-label"></span>
        <div><button type="button" class="case-viewer-zoom" aria-pressed="false">Actual size</button>
        <button type="button" class="case-viewer-close">Close ×</button></div>
        </div><div class="case-viewer-stage"><img alt=""></div>`;

    document.body.appendChild(dialog);

    const stage = dialog.querySelector('.case-viewer-stage');
    const picture = stage.querySelector('img');
    const zoom = dialog.querySelector('.case-viewer-zoom');
    const close = dialog.querySelector('.case-viewer-close');

    let opener;

    /* Reset image zoom and scroll position */

    function resetZoom() {
        stage.classList.remove('is-zoomed');
        stage.scrollTop = 0;
        stage.scrollLeft = 0;
        zoom.textContent = 'Actual size';
        zoom.setAttribute('aria-pressed', 'false');
    }

    /* Open the image viewer when an image is clicked */

    links.forEach(link => link.addEventListener('click', function (event) {

        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

        event.preventDefault();

        opener = link;
        picture.src = link.href;
        picture.alt = link.querySelector('img').alt;

        dialog.querySelector('.case-viewer-label').textContent = picture.alt;

        resetZoom();
        dialog.showModal();
        close.focus();

    }));

    /* Switch between actual size and fit-to-screen */

    zoom.addEventListener('click', function () {

        const active = stage.classList.toggle('is-zoomed');

        zoom.textContent = active ? 'Fit to screen' : 'Actual size';
        zoom.setAttribute('aria-pressed', String(active));

        if (!active) {
            stage.scrollTop = 0;
            stage.scrollLeft = 0;
        }

    });

    /* Close the image viewer */

    close.addEventListener('click', () => dialog.close());

    /* Escape is handled by the native dialog.
       Restore keyboard focus when the viewer closes. */

    dialog.addEventListener('close', function () {

        resetZoom();
        picture.removeAttribute('src');

        if (opener) opener.focus();

    });

})();


/* ==================================================
   05. PROJECT HERO SLIDESHOW

   Displays the masterplan first, then automatically
   transitions to the project film.

   Visitors can manually navigate between slides.

   Automatic transitions stop when the visitor
   interacts with the slideshow.

   Video playback is never interrupted by a timer.
   ================================================== */

document.querySelectorAll('.case-hero-slider').forEach(function(slider) {

    /* Identify slideshow elements */

    const slides = slider.querySelectorAll('.case-hero-slide');
    const dots = slider.querySelectorAll('.case-hero-dot');
    const previous = slider.querySelector('.case-hero-prev');
    const next = slider.querySelector('.case-hero-next');
    const caption = slider.querySelector('.case-hero-caption');

    const captions = [
        '01 / Masterplan perspective',
        '02 / Project film'
    ];

    let currentSlide = 0;
    let slideTimer;


    /* --------------------------------------------------
       05.1 DISPLAY THE SELECTED SLIDE
       -------------------------------------------------- */

    function showSlide(index) {

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach(function(slide, i) {

            const active = i === currentSlide;

            slide.classList.toggle('is-active', active);
            slide.hidden = !active;

            const iframe = slide.querySelector('iframe');

            /* Load the film only when its slide is visible.
               Stop playback when returning to the image. */

            if (iframe) {

                if (active && !iframe.hasAttribute('src')) {
                    iframe.src = iframe.dataset.src;
                }

                if (!active) {
                    iframe.removeAttribute('src');
                }

            }

        });


        /* Update slide indicators */

        dots.forEach(function(dot, i) {

            dot.classList.toggle('is-active', i === currentSlide);

            dot.setAttribute(
                'aria-pressed',
                String(i === currentSlide)
            );

        });


        /* Update caption */

        caption.textContent = captions[currentSlide];

    }


    /* --------------------------------------------------
       05.2 STOP AUTOMATIC TRANSITION

       Manual navigation takes priority.
       -------------------------------------------------- */

    function stopAutomaticSlide() {
        clearTimeout(slideTimer);
    }


    /* Previous slide */

    previous.addEventListener('click', function() {

        stopAutomaticSlide();
        showSlide(currentSlide - 1);

    });


    /* Next slide */

    next.addEventListener('click', function() {

        stopAutomaticSlide();
        showSlide(currentSlide + 1);

    });


    /* Select a slide directly using its indicator */

    dots.forEach(function(dot) {

        dot.addEventListener('click', function() {

            stopAutomaticSlide();
            showSlide(Number(dot.dataset.slide));

        });

    });


    /* Stop the automatic transition if the visitor
       interacts with the hero image or controls. */

    slider.addEventListener('pointerdown', stopAutomaticSlide);
    slider.addEventListener('focusin', stopAutomaticSlide);


    /* --------------------------------------------------
       05.3 AUTOMATIC TRANSITION

       EDIT HERE:
       6000 = 6 seconds
       8000 = 8 seconds
       10000 = 10 seconds

       Automatically transitions once, from the hero
       image to the film, then stops.

       Reduced motion preferences are respected.
       -------------------------------------------------- */

    showSlide(0);

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

        slideTimer = setTimeout(function() {

            showSlide(1);

        }, 6000);

    }

});


/* ==================================================
   END OF SECTION 05
   ================================================== */


/* ==================================================
   06. SHARED NAVIGATION
   Native dropdown with outside-click and Escape support.
   Homepage links highlight the selected section.
   ================================================== */
(() => {
    const header = document.querySelector('#site-header');
    if (!header) return;
    const menu = header.querySelector('.work-menu');
    const summary = menu?.querySelector('summary');
    document.addEventListener('click', event => {
        if (menu?.open && !menu.contains(event.target)) menu.open = false;
    });
    menu?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => { menu.open = false; });
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu?.open) {
            menu.open = false;
            summary?.focus();
        }
    });
    if (document.querySelector('main#home')) {
        const updateCurrent = () => {
            const hash = location.hash.slice(1);
            const selected = ['work', 'about', 'contact'].includes(hash) ? hash : 'home';
            header.querySelectorAll('[data-nav]').forEach(link => {
                if (link.dataset.nav === selected) {
                    link.setAttribute('aria-current', selected === 'home' ? 'page' : 'location');
                } else link.removeAttribute('aria-current');
            });
        };
        window.addEventListener('hashchange', updateCurrent);
        updateCurrent();
    }
})();
