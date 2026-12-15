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
	