/**
    * Validation - Training Request Form (Id: #237259) 
    * 
    * 
    * @requires jQuery and plugins.js
    *
*/
function languagesWorkshopTrainingRequestForm(){

		  $("#form_email_237483").validate({
		    errorElement: "p",
		    errorPlacement:function(error,element){
		                   error.appendTo(element.parent().parent().before());
		              },
		    rules: {
		      "q237483:q1": "required",
              "q237483:q2": "required",
		      "q237483:q3":{
                     required: true,
                     number: true,
              },
		      "q237483:q5":"required",
		      "q237483:q6":"required",
		      "q237483:q7":"required",
		      "q237483:q8":"required",
		      "q237483:q9[]":"required",
		      "q237483:q10":"required",
		      "q237483:q12[]":"required",
              "q237483:q13":"required",
              "q237483:q14":"required",
		      "q237483:q4":{
		          required: true,
		          email: true
		      }
		    },
		    messages: {

              "q237483:q1": "Requesting agency field is required.",
              "q237483:q2": "Contact person field is required. ",
		      "q237483:q3":{
                    required: "Telephone field is required.",
                    number: "Please enter a valid number.",
              },
		      "q237483:q5":"Address field is required.",
		      "q237483:q6":"Specific topics to be covered field is required.",
		      "q237483:q7":"Session Date preferred field is required.",
		      "q237483:q8":"Session Start time field is required.",
		      "q237483:q9[]":"Session Venue field is required.",
		      "q237483:q10":"Session End time field is required.",
		      "q237483:q12[]":"Resources / equipment available at venue field is required.",
              "q237483:q13":"Target participants field is required.",
              "q237483:q14":"Number of participants expected field is required.",
		      "q237483:q4":{
		          required: "Email Address field is required.",
		          email: "Your email address must be in the format of name@domain.com."
		      }
		    }
		  });
}

/**
    * Validation - Become an Interpreter or Translator EOI (Id: #238234)
    * 
    * 
    * @requires jQuery and plugins.js
    *
*/
function becomeAnInterpreterOrTranslatorEOI(){

		  $("#form_email_238235").validate({
		    errorElement: "p",
		    errorPlacement:function(error,element){
		                   error.appendTo(element.parent().parent().before());
		              },
		    rules: {
		      "q238235:q1[]": "required",
		      "q238235:q3":"required",
		      "q238235:q4":"required",
		      "q238235:q5":"required",
		      "q238235:q6":"required",
		      "q238235:q7":"required",
                      "q238235:q13":"required",
                      "q238235:q15":"required",
		      "q238235:q11":{
                     required: true,
                     number: true,
              },
		      "q238235:q12":{
		          required: true,
		          email: true
		      }
		    },
		    messages: {
		      "q238235:q1[]": "I am interested in becoming field is required.",
		      "q238235:q3": "Title field is required.",
		      "q238235:q4": "First Name field is required.",
		      "q238235:q5": "Surname field is required.",
		      "q238235:q12": {
		        required: "Email Address field is required.",
		        email: "Your email address must be in the format of name@domain.com."
		      },
		      "q238235:q6": "Gender field is required.",
		      "q238235:q7": "Residential Address field is required.",
		      "q238235:q11": {
                    required: "Mobile Number field is required.",
                    number: "Please enter a valid number.",
              },
		      "q238235:q13": "Current Occupation field is required.",
		      "q238235:q15": "Brief details of educational qualifications field is required."
		    }
		  });
}

