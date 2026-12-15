/**
---------------------
 Object-fit polyfill
---------------------
*/
if (!('objectFit' in document.body.style)) {
	$('.boxes-nodescription div.shad > img').each(function () {
		var url = $(this).attr('src');
		var div = document.createElement('div');
		$(div).css({
			background: 'url(' + url + ') center / cover',
			width: '100%',
			height: '100%'
		});
		$(this).replaceWith(div);
	});
}
(function () {
	var delay;

	function setMaxItemHeight() {
		var height = 0;
		$('.home-info__topics-list li').each(function () {
			$(this).css('height', 'auto');
			height = Math.max(height, $(this).height());
		})
		$('.home-info__topics-list li').css('height', height);
	}
	setMaxItemHeight();
	$(window).on('resize', function () {
		clearTimeout(delay);
		delay = setTimeout(setMaxItemHeight, 300);
	})
}());
/* * * * * * * * * * * * * * * * * *
 * Show/hide fields conditionally
 * * * * * * * * * * * * * * * * * */
(function($) {
    $.fn.conditionize = function(options) {
        var settings = $.extend({
            hideJS: true
        }, options);
        $.fn.showOrHide = function(listenTo, listenFor, $section) {
            if ($(listenTo).is('select, input[type=text]') && $(listenTo).val() == listenFor) {
                $section.slideDown();
            } else if ($(listenTo + ":checked").val() == listenFor) {
                $section.slideDown();
            } else {
                $section.slideUp();
            }
        }
        return this.each(function() {
            var listenTo = "[name=" + $(this).data('cond-option') + "]";
            var listenFor = $(this).data('cond-value');
            var $section = $(this);
            //Set up event listener
            $(listenTo).on('change', function() {
                $.fn.showOrHide(listenTo, listenFor, $section);
            });
            //If setting was chosen, hide everything first...
            if (settings.hideJS) {
                $(this).hide();
            }
            //Show based on current value on page load
            $.fn.showOrHide(listenTo, listenFor, $section);
        });
    }
}(jQuery));
