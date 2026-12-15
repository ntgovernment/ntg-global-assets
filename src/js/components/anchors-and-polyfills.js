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


