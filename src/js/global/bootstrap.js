/**
 * NT
 * Global JS
 *
 * version: 2
 * file:    global.js
 * author:  NTG (AB)
 * change log:
 *     30-07-2015 13:52 - First revision
 *		 30-04-2015 - Second revision
 */
/*
 * Table of Contents
 *
 * - Global
 * - Before document ready
 * - Document ready

 */
/*
--------------------
Global
--------------------
*/
'use strict';
/*global define */
/*-- 1.1 Declare JS Enabled --*/
$('body').removeClass('no-js').addClass('js-enabled');

/*
--------------------
Before document ready
--------------------
*/
/*-- Global object - APP --*/
var app = {
	isGoUpOn: false,
	scrollSpeed: 500,
	scrollHighSensor: 500,


	before: function () {

	},

	/**
	 * Initial some base staff and binds like 'onclick' events etc.
	 *
	 * @requires jQuery
	 */
	init: function () {
		app.externalLinksInNewWindow();
		app.createAccordions(); //v2
		app.resizeNews(); //homepage news cards
		app.openAccordionByHREF();
		//app.setupFeedback();
		
		/**
		The purpose of stacktable.js is to give you an easy way of converting wide tables to a format that will work better on small screens. It creates a copy of the table that is converted into a 2-column key/value format.
		 */
		
		//$('table').stacktable();
		
		$('#all_captures_table,#fresh_water_captures_table').removeAttr('class').attr('class', ''); //croc captures 208625
		$('#crocodile_captures_tables table.stacktable').remove(); //croc captures 208625
		$('#calculator-wrapper table.small-only, #checklist-wrapper table.small-only').remove(); //treasury calculators
		$('img.imagedropshadow, img.imagequarter, img.imagethird, img.imagehalf, img.imagefull').each(function () {
			app.dataToLightboxGallery(this);
		});
		$('fieldset').each(function () {
			app.addLegendToFieldset(this);
		});
		$('.ac-input').each(function () {
			app.addAttributeToElement(this, 'tabindex', 1);
		});
		$('.ac-text a').each(function () {
			app.addAttributeTabMinusOne(this);
		});
		$(document).on('change', '.ac-input', function () {
			app.checkIfElementIsHiddenIfSoAddTabIndex(this, $('.ac-text td a'));
		});
		$('.conditional').conditionize();
		if (window.innerWidth < 1189) {
			$('span.telephone').each(function () {
				app.convertToTelephone(this);
			});
		}
		$(window).scroll(function () {
			app.buttonUpService(this);
		});
		//Online Application forms datepicker and timepicker
		$('#q208542_q25,#q208542_q28,#q208542_q31,#q208542_q52,#q208542_q49,#q208542_q46,#q208542_q43,#q208542_q40,#q208542_q37,#q208542_q34,#q209337_q17,#q210931_q17,#q210931_q20,#q210937_q15,#q210937_q18,#q211099_q1,#q237483_q7').datepicker({
			dateFormat: 'dd/mm/yy'
		}).val();
		$("#q211099_q1, #q230380_q36, #q237260_q36").datepicker({
			dateFormat: 'dd/mm/yy'
		}).datepicker("setDate", new Date());
		$("#q272489_q3").datepicker({
			yearRange: "-4:+0",
			changeMonth: true,
			changeYear: true,
			dateFormat: 'dd MM yy'
		});
		$('#q238251_q15').datetimepicker({
			dateFormat: 'dd/mm/yy',
			timeFormat: 'hh:mm tt',
			stepHour: 1,
			stepMinute: 1
		});
		$('#q208542_q26,#q208542_q27,#q208542_q29,#q208542_q30,#q208542_q32,#q208542_q33,#q208542_q54,#q208542_q53,#q208542_q51,#q208542_q50,#q208542_q48,#q208542_q47,\n #q208542_q45,#q208542_q44,#q208542_q42,#q208542_q41,#q208542_q39,#q208542_q38,#q208542_q36,#q208542_q35,#q210931_q18,#q210931_q19,#q210931_q21,#q210931_q22,#q210937_q16,#q210937_q17,#q210937_q19,#q210937_q20,#q237483_q8,#q237483_q10').timepicker({
			timeFormat: "hh:mm tt"
		});
		$('#q237483_q8,#q237483_q10').timepicker({
			minuteGrid: 10,
			timeFormat: "hh:mm tt"
		});
		$(document).on('change', '#q209337_q16', function () {
			app.formCheckIfOtherSelected(this);
		});
		$(document).on('change', '#plants_genus', function () {
			app.submitForm(this);
		});
		$(document).on('change', '#plants_species', function () {
			app.submitForm(this);
		});
		$(document).on('change', '#plants_variety', function () {
			app.submitForm(this);
		});
		$(document).on('change', '#book_interpreter', function () {
			app.formInterpreterSelected(this);
		});
		$(document).on('change', 'input[data-renewal="renewal_pest_menag"]', function () {
			app.checkIfInputIsEmpty(this);
		});
		$(document).on('keyup', '#q229704_q2', function () {
			app.inputValue(this);
		});
		$(document).on('click', '#q230380_q16_0', function () {
			app.showHidePostalAddress1080User(this)
		});
		$(document).on('click', '#q237260_q16_0', function () {
			app.showHidePostalAddress1080User(this)
		});
		$(document).on('click', '#q229702_q6_0', function () {
			app.showHidePostalAddress(this)
		});
		$(document).on('click', '#q230380_q1_3', function () {
			app.focusOnInput($('#q230380_q2'));
		});
		$(document).on('click', '#q237260_q1_3', function () {
			app.focusOnInput($('#q237260_q2'));
		});
		$(document).on('click', '#q229468_q3_3', function () {
			app.focusOnInput($('#q229468_q4'));
		});
		$(document).on('click', '#q210064_q18_3', function () {
			app.focusOnInput($('#q210064_q19'));
		});
		$(document).on('click', '#q210937_q31_7', function () {
			app.focusOnInput($('#q210937_q30'));
		});
		$(document).on('click', '#add_more_dates', function () {
			app.addMoreDatesToForm(this);
		});
		$(document).on('click', '.form-styled input[type=checkbox] + label', function () {
			app.formCheckboxes(this);
		});
		$(document).on('click', '.back-to-top a, .index.scroll a, .scrollto', function (e) {
			app.scrollTo(e, this);
		});
		$(document).on('click', '#btn-print', function (e) {
			e.preventDefault();
			window.print();
		});
		$(document).on('click', '.printPage', function (e) {
			app.printPage(e, this, $(this).attr('href'));
		});

		//Change multipart menu toggle text
		$(document).on('click', '#guide-toggle', function(e){
		  e.preventDefault();
			var targetMenu = $(this).attr('aria-controls');
		  $(this).text(function(){
		    return ($("ul[id="+targetMenu+"]").hasClass('show') ? "Show menu" : "Hide menu" );
		  });
		});

		//right side page option icon text desc
		$('[data-toggle="popover"]').popover({
	    trigger: "hover",
	    placement: "left",
	    container: ".page-options"
	  });

		//remove border from linked Images
		$('.content a').each(function(){
        if($(this).has('img').length > 0){
        $(this).css('border', 'none');
		    }
		});
		
		
		$('#content a').each(function(){
        if($(this).has('img').length > 0){
        $(this).css('border', 'none');
		    }
		});
		
		

		//Full width if related link assets don't exist
		var related = $('#main-content.col-lg-8').siblings();
		if(!related){
			$('#main-content').removeClass('col-lg-8').addClass('col-12');
		}


		//google events
		$(document).on('click', 'label.ac-label, .accordion', function () {
			app.createEvent(this, 'Accordion', 'Toggle');
		});
		$(document).on('click', 'a.cta', function () {
		  app.createEvent(this, 'Call to action', 'Click');
		});
		$(document).on('click', 'a[href^="tel:"]', function () {
			app.createEvent(this, 'Telephone number', 'Call');
		});
		$(document).on('click', 'a[href^="mailto:"]', function () {
			app.createEvent(this, 'Email address', 'Click');
		});
		$(document).on('click', 'table.large-only.sortable th', function () {
			$(this).closest('table.large-only.sortable').find('th').removeClass('active');
			$(this).addClass('active');
		});
		//GA search event
		$(document).on('click tap', '.CoveoSearchButton', function (e) {
			app.trackSearch(this, true);
		}); //click on button
		$('#quick-search__query,#quick-search__query2').keypress(function (e) {
			var key = e.which;
			if (key == 13) { // the enter key code
				app.trackSearch(this, false)
				return false;
			}
		});
		$(document).on('click', '#q230380_q22_0', function () {
			app.checkIfYesRadioButton('.previously_held .if_yes_option', '#q230380_q23')
		});
		$(document).on('click', '#q230380_q22_1', function () {
			app.checkIfNoRadioButton('.previously_held .if_yes_option')
		});
		$(document).on('click', '#q230380_q24_0', function () {
			app.checkIfYesRadioButton('.previously_convicted .if_yes_option', '#q230380_q25')
		});
		$(document).on('click', '#q230380_q24_1', function () {
			app.checkIfNoRadioButton('.previously_convicted .if_yes_option')
		});
		$(document).on('click', '#add_more_attachments', function () {
			app.addMoreAttachmentsToForm(this, '.atachments_form div:hidden:first');
		});
		$(document).on('click', '.accToggle', function (e) {
			e.preventDefault();
			app.toggleAccordions(this);
		});
		/* FIX for page REGO number - there is no plugins attached, so we need tocheck it before INIT */
		if (typeof plugins == "boolean") {
			$('input, textarea').placeholder();
			$('.responsive-table').stacktable({
				hideOriginal: true
			});
		}
		//PIC search database #232212
		$('#picSearch input').on('keyup', function () {
			app.disableOtherInpustInsideFormPics(this);
		});
		$('#btnSearch').on('click', function () {
			app.getDataFromInputsOnclickPics();
		});
		$('#picSearch input').on('keypress', function (e) {
			app.getDataFromInputsOnkeypressPics(this, e);
		});
		//resetBtnPic
		$('#resetBtnPic').on('click', function () {
			app.resetDataFromInputsOnclickPics();
		});
		//Northern Territory Brands Register Search Database search database #232786
		$('#brandsBtnSearch').on('click', function () {
			app.getDataFromInputsOnclickBrands();
		});
		$('#brandsSearch input').on('keypress', function (e) {
			app.getDataFromInputsOnkeypressBrands(this, e);
		});
		$('#brandsResetBtn').on('click', function () {
			app.resetDataFromInputsOnclickBrands();
		});

		//Accordion heading anchor
		if($('body .accordion').length){
        var hash = window.location.hash;
        if(hash){
            var title = $(hash).prev('h2.accordion');
            if(title){
                $(hash).css('display', 'block');
                $(title).addClass('active');
                $('html, body').animate({
                  scrollTop: $(title).offset().top
                }, 1000);
            }
        }
    }

	},
	