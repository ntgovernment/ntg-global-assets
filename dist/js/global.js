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
	/**
	 * function will set up tabindex to -1
	 *
	 *
	 * @requires jQuery
	 *
	 */
	addAttributeTabMinusOne: function (el) {
		$(el).attr('tabindex', '-1');
	},
	/**
	 * function will add legend to each fieldset for WCAG AAA purposes
	 *
	 *
	 * @requires jQuery
	 *
	 */
	addLegendToFieldset: function (el) {
		$(el).not('legend').append('<legend style="display:none">Legend</legend>');
	},
	/**
	 * function will change tabindex in element for WCAG AAA purposes
	 *
	 *
	 * @requires jQuery
	 *
	 */
	checkIfElementIsHiddenIfSoAddTabIndex: function (el, elToAttr) {
		if ($(el).is(':checked')) {
			$(elToAttr).attr('tabindex', 1)
		} else {
			$(elToAttr).attr('tabindex', '-1');
		}
	},
	/**
	 * function will submit the form
	 *
	 *
	 * @requires jQuery
	 *
	 */
	submitForm: function (el) {
		$(el).siblings().val('');
		if ($(el).val() !== '') {
			$(el).closest('form').trigger('submit');
		}
	},
	/**
	 * function will add attribute to element
	 * @example
	 *  <div class='input_wrapper'>
	 *    <a id="one" name="some name attr"></a>
	 *  </div>
	 *
	 * @requires jQuery
	 *
	 */
	addAttributeToElement: function (el, attrName, arrtValue) {
		$(el).attr(attrName, arrtValue);
	},
	/**
	 * when reset button is clicked function clear all data from table and from inputs
	 *
	 *
	 * @requires jQuery
	 *
	 */
	resetDataFromInputsOnclickBrands: function () {
		var table_wrapper = $('#results tbody'),
			final_result = '<tr><td align="center" colspan="5">-- Please enter some search criteria --</td></tr>',
			picFormInputs = $('#brandsSearch input[type="text"]');
		picFormInputs.val('').attr('disabled', false).attr("placeholder", "");
		table_wrapper.empty().append(final_result);
	},
	/**
	 * Function is calling database url - http://brand.primaryindustry.nt.gov.au/BrandsSearch.asp
	 *
	 *
	 * @requires jQuery
	 *
	 */
	brandsAjaxCall: function (brand, owner, property_name, search) {
		$('#results').hide();
		$("#loadingImage").show();
		$.ajax({
			url: globalsURLs.brandsRestUrl,
			method: 'get',
			data: {
				brandname: brand,
				ownername: owner,
				runname: property_name,
				submit1: search
			},
			success: function (result) {
				var table_wrapper = $('#results tbody'),
					final_result,
					remove_first = result.replace(/'/g, '"').replace(/\n|\r/g, "").replace(/\t/g, "").replace(/  +/g, " "),
					mid_result = remove_first.match(/\<td\>\<strong\>Registered Owner\<\/strong\>\<\/td\> \<\/tr\> (.*) \<\/table\> \<\/td\> \<\/tr\> \<tr\> \<td colspan\=\"2\" \>\<strong\>Notes\<\/strong\>\<\/td\> \<\/tr>/);
				if (mid_result === null) {
					final_result = '<tr><td align="center" colspan="5">No results has been found.</td></tr>'
				} else {
					final_result = mid_result[1].replace(/style\=\"font-size\: 80\%\;vertical\-align\:top\; text\-align\:center"/g, "").replace(/\<B\>\<FONT Size\=2\>/g, "").replace(/\<\/FONT\>\<br \/\>/g, " ").replace(/align\=left/g, "").replace(/\<\/B\>/g, "").replace(/\<FONT Size\=\-1\>/g, "");
				}
				if (final_result.length < 1) {
					final_result = '<tr><td align="center" colspan="5">No results has been found.</td></tr>'
				}
				table_wrapper.append(final_result);
				$("#loadingImage").hide();
				$('#results').show();
			}
		});
	},
	/**
	 * when enter button on keyboard is clicked function takes data and sends to brandsAjaxCall
	 *
	 *
	 * @requires jQuery
	 *
	 */
	getDataFromInputsOnkeypressBrands: function (el, e) {
		if (e.which == 13) {
			if ($(el).val() !== '') {
				var brand_val = $('#brand').val().toUpperCase(),
					owner_val = $('#owner').val().toUpperCase(),
					property_name = $('#propertyName').val().toUpperCase(),
					btn_search = $('#valueSearch').val(),
					table_wrapper = $('#results tbody').empty();
				app.brandsAjaxCall(brand_val, owner_val, property_name, btn_search);
			} else {
				alert("One of the fields must be filled!");
			}
		}
	},
	/**
	 * when search button is clicked function takes data and sends to brandsAjaxCall
	 *
	 *
	 * @requires jQuery
	 *
	 */
	getDataFromInputsOnclickBrands: function () {
		var brand_val = $('#brand').val().toUpperCase(),
			owner_val = $('#owner').val().toUpperCase(),
			property_name = $('#propertyName').val().toUpperCase(),
			btn_search = $('#valueSearch').val(),
			table_wrapper = $('#results tbody').empty();
		app.brandsAjaxCall(brand_val, owner_val, property_name, btn_search);
	},
	/**
	 * when reset button is clicked function clear all data from table and from inputs
	 *
	 *
	 * @requires jQuery
	 *
	 */
	resetDataFromInputsOnclickPics: function () {
		var table_wrapper = $('#results tbody'),
			final_result = '<tr><td align="center" colspan="4">-- Please enter some search criteria --</td></tr>',
			picFormInputs = $('#picSearch input[type="text"]');
		picFormInputs.val('').attr('disabled', false).attr("placeholder", "");
		table_wrapper.empty().append(final_result);
	},
	/**
	 * Function is calling database url - http://pic.primaryindustry.nt.gov.au/PICsearch.asp
	 *
	 *
	 * @requires jQuery
	 *
	 */
	picAjaxCall: function (pic, pname, street, search) {
		$('#results').hide();
		$("#loadingImage").show();
		$.ajax({
			url: globalsURLs.picRestUrl,
			method: 'get',
			data: {
				tail_tag: pic,
				place_name: pname,
				txtProperty: street,
				submit1: search
			},
			success: function (result) {
				var table_wrapper = $('#results tbody'),
					final_result,
					remove_first = result.replace(/'/g, '"').replace(/\n|\r/g, "").replace(/\t/g, "").replace(/  +/g, " "),
					mid_result = remove_first.match(/\<TR Table3\> \<TD height\=\"52\" colspan\=\"2\" style\=\"border\-bottom\:1pt \#666 solid\;\"\>\<TABLE width\=\"100\%\"\> \<TR ID\=\"Table5\"\> \<TD\> \<div align\=\"center\"\>\<strong\>PIC\<\/strong\>\<\/div\>\<\/TD\> \<TD\> \<div align\=\"center\"\>\<strong\>Property Name\<\/strong\>\<\/div\>\<\/TD\> \<TD\> \<div align\=\"center\"\>\<strong\>Street Name\<\/strong\>\<\/div\>\<\/TD\> \<TD\> \<div align\=\"center\"\>\<strong\>Region\<\/strong\>\<\/div\>\<\/TD\> \<\/TR\> (.*)\<\/TABLE\>\<\/TD\> \<\/TR\> \<tr\> \<TD colSpan\=\"2\" height\=\"15\"\>\<p align\=\"center\" class\=\"notetext\"\>\&nbsp\;\&nbsp\;Note\:\&nbsp\;/);
				if (mid_result === null) {
					final_result = '<tr><td align="center" colspan="5">No results has been found.</td></tr>'
				} else {
					final_result = mid_result[1].replace(/\<font size\=\"2\"\>/g, "").replace(/\<\/font\>/g, "").replace(/align\=\"right\"/g, "").replace(/align\=\"center\"/g, "").replace(/\<div \>/g, "").replace(/\<\/div\>/g, "");
				}
				if (final_result.length < 1) {
					final_result = '<tr><td align="center" colspan="4">No results has been found.</td></tr>';
				}
				table_wrapper.append(final_result);
				$("#loadingImage").hide();
				$('#results').show();
			}
		});
	},
	/**
	 * when enter button on keyboard is clicked function takes data and sends to picAjaxCall
	 *
	 *
	 * @requires jQuery
	 *
	 */
	getDataFromInputsOnkeypressPics: function (el, e) {
		if (e.which == 13) {
			if ($(el).val() !== '') {
				var pic_number_val = $('#picNumber').val().toUpperCase(),
					property_name_val = $('#propertyName').val().toUpperCase(),
					street_address_val = $('#streetAddress').val().toUpperCase(),
					btn_search = $('#valueSearch').val(),
					table_wrapper = $('#results tbody').empty();
				app.picAjaxCall(pic_number_val, property_name_val, street_address_val, btn_search);
			} else {
				alert("One of the fields must be filled!");
			}
		}
	},
	/**
	 * when search button is clicked function takes data and sends to picAjaxCall
	 *
	 *
	 * @requires jQuery
	 *
	 */
	getDataFromInputsOnclickPics: function () {
		var pic_number_val = $('#picNumber').val().toUpperCase(),
			property_name_val = $('#propertyName').val().toUpperCase(),
			street_address_val = $('#streetAddress').val().toUpperCase(),
			btn_search = $('#valueSearch').val(),
			table_wrapper = $('#results tbody').empty();
		app.picAjaxCall(pic_number_val, property_name_val, street_address_val, btn_search);
	},
	/**
	 * Function is check if the input is filled, if so the rest of inputs arround this div receive attr disabled
	 *
	 *
	 * @requires jQuery
	 * @example
	 *  <div class='input_wrapper'>
	 *    <input type="text" id="one" />
	 *    <input type="text" id="sec" />
	 *    <input type="text" id="th" />
	 *  </div>
	 *
	 */
	disableOtherInpustInsideFormPics: function (el) {
		if ($(el).val().length > 0) {
			$(el).siblings('input').attr('disabled', true).attr("placeholder", "Remove text from the completed fields to unlock");
		} else {
			$(el).siblings('input').attr('disabled', false).attr("placeholder", "");
		}
	},
	/**
	 * Function is check if the number of attachments a as specified
	 * Maximum 5 attachments and button will get attribute disable.
	 *
	 * @requires jQuery
	 *
	 */
	addMoreAttachmentsToForm: function (el, wrapper_with_hidden_el) {
		if ($(wrapper_with_hidden_el).length < 1) {
			$(el).attr("disabled", true).html('Maximum numbers of attachments has been added');
		}
		$(wrapper_with_hidden_el).show();
	},
	/**
	 * Function check if 'YES' radio button has been selected.
	 * if so elment will be shown and focused
	 * @requires jQuery
	 *
	 */
	checkIfYesRadioButton: function (el, option_focused) {
		$(el).show();
		$(option_focused).focus();
	},
	/**
	 * Function check if 'NO' radio button has been selected.
	 * if so elment will be hide
	 * @requires jQuery
	 *
	 */
	checkIfNoRadioButton: function (el, option_focused) {
		$(el).hide();
	},
	/**
	 * Function check if 'Postal address' is the same as 'Residential address' #230379.
	 * if so elment will be show/hide
	 * @requires jQuery
	 *
	 */
	showHidePostalAddress1080User: function (el) {
		if (el.checked) {
			$('.postal_address').hide();
		} else {
			$('.postal_address').show();
		}
	},
	/**
	 * Function check if 'Is this a renewal?' checkbox is selected, if so input hide/show #229452.
	 * if so lement will be focused
	 * @requires jQuery
	 *
	 */
	checkIfInputIsEmpty: function (el) {
		var wrapper_input = $('#q229704_q2').parent().parent();
		if (el.value == '0') {
			$('#q229704_q2').val('');
			wrapper_input.show();
			$('#form_email_229453_submit').attr('disabled', true);
			$('#q229704_q2').focus();
		} else if (el.value == '1') {
			wrapper_input.hide();
			$('#form_email_229453_submit').attr('disabled', false);
		}
	},
	inputValue: function (el) {
		if (el.value != '' && $('#q229704_q1_0').is(':checked')) {
			$('#form_email_229453_submit').removeAttr('disabled');
		} else {
			$('#form_email_229453_submit').attr('disabled', true);
		}
	},
	/**
	 * Function check if 'Postal address' is the same as 'Residential address' #229452.
	 * if so lement will be focused
	 * @requires jQuery
	 *
	 */
	showHidePostalAddress: function (el) {
		if (el.checked) {
			$('.form_multisections fieldset.sq-form-section:nth-child(4)').hide();
		} else {
			$('.form_multisections fieldset.sq-form-section:nth-child(4)').show();
		}
	},
	/**
	 * Function check if 'other' element has been selected.
	 * if so lement will be focused
	 * @requires jQuery
	 *
	 */
	focusOnInput: function (el) {
		if (el.is(':hidden')) {
			el.show();
		}
		el.focus();
	},
	/**
	 * Book an Aboriginal interpreter - function check the value of option
	 * if value is not empty user is redirect to url
	 *
	 * @requires jQuery
	 *
	 */
	formInterpreterSelected: function (el) {
		var url = $(el).val(); // get selected value
		if (url) { // require a URL
			window.location = url; // redirect
		}
		return false;
	},
	/**
	 * Online Application gambling -  function check if 'other' element has been selected.
	 * if so, $('.extra_other_field_gambling') will show or hide
	 *
	 * @requires jQuery
	 *
	 */
	formCheckIfOtherSelected: function (el) {
		var element_to_show = $('.extra_other_field_gambling');
		if ($(el).val() === 'other') {
			element_to_show.css('display', 'block');
		} else(element_to_show.css('display', 'none'))
	},
	/**
	 * Online Application for Facility Hire - Marrara Indoor Stadium click event will add more divs with dates and times to form.
	 * Maximum 10 divs and button will be hide
	 *
	 * @requires jQuery
	 *
	 */
	addMoreDatesToForm: function (el) {
		if ($('#extra_dates_marrara div:hidden:first').length < 1) {
			$(el).attr("disabled", true).html('Maximum numbers of dates has been selected');
		}
		$('#extra_dates_marrara div:hidden:first').show();
	},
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