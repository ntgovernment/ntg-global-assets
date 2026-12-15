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
	