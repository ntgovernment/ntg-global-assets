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
	