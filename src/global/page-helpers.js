/**
	 * Each link elements with image with img.imagedropshadow, img.imagequarter, img.imagethird, img.imagehalf, img.imagefull
	 * inside will get data needed to lightbox gallery
	 * Example: <a href="image URL"><img class="imagequarter" alt="alt to image" src="image URL"/></a>
	 * @requires jQuery
	 *
	 */
	dataToLightboxGallery: function (el) {
		var altthis = $(el).attr('alt');
		var srcthis = $(el).attr('src');
		$(el).parent('a').attr({
			href: srcthis,
			'data-lightbox': 'galery',
			'data-title': altthis
		});
	},



	/**
	 * Showing / hidding tool button 'scroll up' whe user will scroll page below to 'scrollHighSensor' pixels from top
	 *
	 * @requires jQuery
	 *
	 * @el {object} to check high of user scrolled page
	 * @scrollHighSensor {number} global var to make checkpoint on which high show the 'button up'
	 */
	buttonUpService: function (el) {
		if (!app.isGoUpOn) {
			if ($(el).scrollTop() > app.scrollHighSensor) {
				app.isGoUpOn = true;
				$('.back-to-top').stop(true, true).fadeIn(500);
			}
		} else {
			if ($(el).scrollTop() <= app.scrollHighSensor) {
				$('.back-to-top').stop(true, true).fadeOut(500);
				app.isGoUpOn = false;
			}
		}
	},






	/**
	 * function smoothly slide to 'href' . Each link with class 'scrollto'
	 *
	 * @requires jQuery
	 * @e {event} event triggered
	 * @el {object} link triggered
	 */
	scrollTo: function (e, el) {
		e.preventDefault();
		var target = $(el).attr('href');
		$('html,body').animate({
			scrollTop: $(target).offset().top
		}, app.scrollSpeed);
	},
	/**
	 * toggling class 'checked' for form with class 'form-styled' and special markup.
	 *
	 * @requires jQuery
	 * @example
	 * <form class='form-styled'>
	 * <div class='item'>
	 *  <input id='filter1' type='checkbox' name='filter' value='1' checked='checked'>
	 *  <label for='filter1' class='checked'>Arts, sport and leisure</label>
	 * </div>
	 * </form>
	 * @e {event} event triggered
	 * @el {object} link triggered
	 */
	formCheckboxes: function (el) {
		$(el).toggleClass('checked');
	},
	/**
	 * function convert telephone number (marked with span class "telephone") to clickable version for mobile devices to make a call immediatelly form webpage. Function required additional string with proper number with no dashes and dots. String will be easily provided by client in second class name, so example would be looks as below:
	 *
	 * @example
	 * class="telephone 012345678"
	 *
	 *It can be easily added in EES
	 *
	 * @requires jQuery
	 */
	convertToTelephone: function (el) {
		var number = $(el).text();
		var classes = $(el).attr('class');
		var elements = classes.split(' ');
		$(el).wrap('<a href="tel:' + elements[1] + '"></a>');
	},
	/**
	 * Simple print external doc
	 *
	 * @requires jQuery
	 * @doc {string} link to external document
	 */
	printPage: function (e, obj, doc) {
		e.preventDefault();
		var printwin = window.open(doc, '', 'width=1024px,height=600px,scrollbars=yes');
		printwin.focus();
	},
	
	//force external links to open in new window
	externalLinksInNewWindow: function () {
		$('a').not('[href*="mailto:"]').each(function () {
			var isInternalLink = new RegExp('/' + window.location.host + '/');
			if (!isInternalLink.test(this.href)) {
				//$(this).attr('target', '_blank'); // updated on 19-12-2023 as per the content team request - CP
				$(this).addClass('external');
			}
		});
		$('a.external').has('img').removeClass('external');
		$("a[href*='javascript']").removeClass('external');
	
	    // remove external class from telephone number links
		$('a[href*="tel:"]').each(function() {
            $(this).removeClass('external')
        });
	},

	/*
	  Accordions v2
	*/
	createAccordions: function () {
		var accordion = document.getElementsByClassName("accordion");
		for (var i = 0; i < accordion.length; i++) {
			accordion[i].onclick = function () {
				this.classList.toggle("active");
				var panel = this.nextElementSibling;
				if (panel.style.display === "block") {
					panel.style.display = "none";
				} else {
					panel.style.display = "block";
				}
			}
		}
	},
	toggleAccordions: function (element) {
		if ($(element).hasClass('open-ac')) {
			$('input.ac-input').prop('checked', true); /* This  caters for the first iteration of accordions */
			$('.panel').show();
			$('.accordion').addClass('active');
		}
		if ($(element).hasClass('close-ac')) {
			$('input.ac-input').prop('checked', false); /* This  caters for the first iteration of accordions */
			$('.panel').hide();
			$('.accordion').removeClass('active');
		}
	},
	
	openAccordionByHREF: function() {
	    if( window.location.hash.substr(1).length > 0 ) {
	        $('#' + window.location.hash.substr(1)).find('[data-toggle=collapse]').trigger('click');
	    }
	},
	
	//
	//method: true = click/tap search icon, false = keypress in input
	trackSearch: function (element, method) {
		if (method) {
			var searchBox = $(element).siblings('input.CoveoQueryBox');
			var searchTerm = $(searchBox).val();
		} else {
			var searchTerm = $(element).val();
		}
		ga('send', {
			hitType: 'event',
			eventCategory: 'Search',
			eventAction: 'Coveo',
			eventLabel: searchTerm
		});
	},
	/*
	  Create a GA event
	*/
	createEvent: function (element, category, action) {
		var pageTitle = $('main h1:eq(0)').text();
		var context = pageTitle + " - " + $(element).text();
		ga('send', {
			hitType: 'event',
			eventCategory: category,
			eventAction: action,
			eventLabel: context
		});
	},
	resizeNews: function(){
		var maxHeight = 0;
		$('.homepage .item .card').each(function(){
		    maxHeight = $(this).height() > maxHeight ? $(this).height() : maxHeight;
		});
		$('.homepage .item .card').each(function(){
		   $(this).height(maxHeight);
		});
	},
	
	setupFeedback: function(el) {
	    
	    //DO not apply to pages that aren't feedback enabled (topic pages, homepage) 
	    if ( $('input[name=feedback_asset]').length === 0) {
	        return false;
	    }

	    if (typeof(Storage) !== "undefined") {
            
            // Retrieve existing item
            var pages = localStorage.getItem("ntg_pages_history");

            if(!pages) {
                var pages = [];
            } else {
                pages = JSON.parse(pages);
            }
            
            //Max the array at the last 10 items
            if(pages.length > 9) {
                //Drop the first (oldest) item
                pages = pages.slice(1);
                //Allows spot for new array item below
            }

            // Add current page
            var currentPageObj = {
                asset: $('input[name=feedback_asset]').val(),
                name: $('meta[name="dcterms.title"]').attr('content'),
                URL: document.location.href
            }
            
            pages.push(currentPageObj);
    
            // Store item
            localStorage.setItem("ntg_pages_history", JSON.stringify(pages) );
            console.log(pages);
            
        } else {
            // Sorry! No Web Storage support..
        }
	}
};
