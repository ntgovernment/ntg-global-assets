$(function () {
    initPolyfills(); //fix anchor links bugs in IE
    initAnchorList(); //display anchor links
});

/*-------------------------------------------
B4 - Anchor links - JH:20200605
--------------------------------------------*/
function initAnchorList() {
    var anchorlist = document.getElementById('anchor-list');
        if(anchorlist) {
            var list = anchorlist.querySelector('ul');
            document.querySelectorAll('.content__main h2').forEach(function(e) {
              list.insertAdjacentHTML('beforeend', '<li><a href="#' + e.innerHTML.replace(/\s/g, '-') + '">' + e.innerHTML + '</a></li>');
              e.setAttribute('id', e.innerHTML.replace(/\s/g, '-'));
        });
    }
    
     // Hide in page nav if container is hidden:        
        $('.hidden').each(function(i, obj) {
            
            $(this).find('h2').each(function(key, val) {
                var hiddenHeading =  val.attributes.id.value;
                hiddenHeading = '#'+hiddenHeading;

              $(".inpage-nav-links li").each(function() {
                // Find the anchor element within the current list item
                var anchor = $(this).find("a");
            
                // Get the href attribute of the anchor
                var href = anchor.attr("href");
            
                // Check if the href matches the targetHref
                if (href === hiddenHeading) {
                  $(this).hide();
                }
              });
            });
        });  
}




function initPolyfills() {
    // function to make IE11 support forEach
    if(window.NodeList && !NodeList.prototype.forEach) {
        NodeList.prototype.forEach = Array.prototype.forEach;
    }
}


//// IN PAGE NAV ////

function initInPageNav() {
    
    if ($('[data-component="ntg-inpage-nav"]').length) {
        
        //Render H2s (or any heading with ".inpage-nav-item" class) into the list 
        var target_list = $('ul.ntg-inpage-nav');
        
        if ($('h2').length) {
            $(target_list).append('<li class="nav-item heading">On this page</li>');
        }
        
        $("h2:not(.accordion-header)").each(function () {
            
            var anchorName = $(this).text().replace(/\W/gi, "-").toLowerCase();
            
            $(this).attr('id', anchorName);
            $(this).addClass('scroll-point');
            $(target_list).append('<li class="nav-item" data-anchor-name=' + anchorName + '><a class="nav-link ps-0 pb-0" href="#' + anchorName + '">' + $(this).text() + '</a></li>');
            });
        
        // Hide in page nav if alert:
        if($('h2').parent().hasClass("page-alert")) {
            var alertHeading =  $('.page-alert').find('h2').text().replace(/\W/gi, "-").toLowerCase();
            console.log(alertHeading);
            $(".ntg-inpage-nav").find(`[data-anchor-name='${alertHeading}']`).addClass('hidden');
        }
        
        // Hide in page nav if container is hidden:        
        $('.hidden').each(function(i, obj) {
            var hiddenHeading =  $(this).find('h2').text().replace(/\W/gi, "-").toLowerCase();
            $(".ntg-inpage-nav").find(`[data-anchor-name='${hiddenHeading}']`).addClass('hidden');
        });

            
        // Check for number of hidden divs:    
          // var hiddenDivs = document.getElementsByClassName('hidden');
          // console.log(hiddenDivs.length);
        
    }
}

// scroll to section id on page load
$(window).on('load', function(event) {
    
    var elId = window.location.hash;
    
    if (elId.length > 1) {
        var topOfElement = document.getElementById(elId.substr(1));
        
        if (topOfElement) {
            topOfElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }
    
});



$(document).ready(function() {

/*-------------------------------------------
B4 - Accordion (content template styles)
--------------------------------------------*/

$('li[data-component="accordion"]').siblings('li[data-component="accordion"]').wrapAll( $('<ul></ul>' ).addClass('accordion-group-wrapper') );


initInPageNav();

});