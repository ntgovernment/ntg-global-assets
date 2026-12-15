/*
--------------------
Document ready
--------------------
*/
app.before();
/*-- APP initialisation  --*/
app.init();

$(document).ready(function () {
    //  Accordion - open and close all
    $(".btn-show").click(function (e) {
        $(".accordion-group .collapse").collapse('show');
    });
    $(".btn-hide").click(function (e) {
        $(".accordion-group .collapse").collapse('hide');
    });
    
    // Alert banner handle function
    function handleAlertBanner() { 
        //Sitebanner close button on click function
        $('.ntg-sidewide-alert .close').on('click', function() {
            sessionStorage.setItem('site-alert-dismissed', true);
        });
    
        //Retrive session variable, check user's choice
        var isSiteAlertDismissed = sessionStorage.getItem('site-alert-dismissed');
    
        if(isSiteAlertDismissed == "true") //Keep the alert dismissed
        {
            $('.ntg-sidewide-alert').addClass('d-none');
        }
        
        else //Show the alert
        {
            $('.ntg-sidewide-alert').addClass('d-block'); 
        }
    
    }

    handleAlertBanner(); //call handleAlretBanner function
    
    //fix for unordered list bullet items in forms
    $(".content form ul li input[type=radio], .content form ul li input[type=checkbox], .content form ul li input[type=text], .content form ul li input[type=search]").each(function() {
       $(this).parents('li').addClass('no-before');
       $(this).parents('ul').addClass('no-padding');
    });
    
    //expand accordion groups if if the URL has a query string equals expanded=1
    var queryString = window.location.search.substring(1);
    if (queryString == "expanded=1" && $('body .accordion-group').length) {
        $(".accordion-group .collapse").collapse('show');
    }
    
    
    //Set Print Date
    const dateContainer = document.getElementById("print-date");
    const currentDate = new Date();
    dateContainer.setAttribute("data-date", currentDate.toLocaleDateString());
    
    // Display the email address to the Commissioner for Public Employment email where it shows the link - OS-117454
    $('.print-email a[href^="mailto:"]').each(function() {
        // Extract email address from href attribute
        var email = $(this).attr('href').replace('mailto:', '');
        // Replace link text with email address
        $(this).text(email);
    });    
    
    // Display external link icon + URL in print - OS-117454
    if (window.matchMedia) {
        // Check if the current media matches print
        if (window.matchMedia('print').matches) {
            // Loop through each anchor link with class "external"
            $("a.external").each(function(){
                // Append Font Awesome icon after anchor link text
                $(this).append('<i class="far fa-external-link" style="padding-left: 5px; font-size: 0.75rem;"></i>');
            });
        }
    }   
});