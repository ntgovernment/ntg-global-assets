$(function(){

$(document).on('click','#form_email_230380_submit',function(){userAuthorisation1080Validate();});
$(document).on('click','#form_email_237260_submit',function(){applicationForA1080BaitInjectionAuthorisation();});
$(document).on('click','#form_email_237483_submit',function(){languagesWorkshopTrainingRequestForm();});
$(document).on('click','#form_email_238235_submit',function(){becomeAnInterpreterOrTranslatorEOI();});
$(document).on('click','#form_email_238251_submit',function(){onlineAntisocialBehaviourComplaintForm();});
$(document).on('click','#form_email_212684_submit',function(){territoryFamiliesSubmissionForm();});


});

/**
    * Validation - Application for a 1080 user authorisation (Id: #230379) 
    * 
    * 
    * @requires jQuery and plugins.js
    *
    */
   function userAuthorisation1080Validate(){
		  $("#form_email_230380").validate({
		    errorElement: "p",
		    errorPlacement:function(error,element){
		                   error.appendTo(element.parent().parent().before());
		              },
		    rules: {
		      "q230380:q1": "required",
		      "q230380:q3":"required",
		      "q230380:q4":"required",
		      "q230380:q5":"required",
		      "q230380:q11":"required",
		      "q230380:q14":"required",
		      "q230380:q15":"required",
		      "q230380:q22":"required",
		      "q230380:q24":"required",
		      "q230380:q30":"required",
		      "q230380:q35[]":"required",
		      "q230380:q25":"required",
		      "q230380:q23":"required",
		      "q230380:q10":{
		          required: true,
		          email: true
		      }
		    },
		    messages: {
		      "q230380:q1": "Title field is required.",
		      "q230380:q3": "Are you over 18 years of age field is required.",
		      "q230380:q4": "Surname field is required.",
		      "q230380:q5": "Given Name field is required.",
		      "q230380:q10": {
		        required: "Email Address field is required.",
		        email: "Your email address must be in the format of name@domain.com."
		      },
		      "q230380:q11": "Address field is required.",
		      "q230380:q14": "State field is required.",
		      "q230380:q11": "Address field is required.",
		      "q230380:q15": "Post Code field is required.",
		      "q230380:q22": "Previously held field is required.",
		      "q230380:q24": "Previously convicted field is required.",
		      "q230380:q30": "Minimum 1 attachment is required.",
		      "q230380:q35[]": "Declaration field is required.",
		      "q230380:q25": "Please describe the detail of the offense.",
		      "q230380:q23": "Please provide authorisation No."
		    }
		  });
}

/**
    * Validation - Application for a 1080 Bait Injection Authorisation (Id: #237259) 
    * 
    * 
    * @requires jQuery and plugins.js
    *
*/
function applicationForA1080BaitInjectionAuthorisation(){

		  $("#form_email_237260").validate({
		    errorElement: "p",
		    errorPlacement:function(error,element){
		                   error.appendTo(element.parent().parent().before());
		              },
		    rules: {
		      "q237260:q1": "required",
		      "q237260:q3":"required",
		      "q237260:q4":"required",
		      "q237260:q5":"required",
		      "q237260:q11":"required",
		      "q237260:q14":"required",
		      "q237260:q15":"required",
		      "q237260:q30":"required",
		      "q237260:q35[]":"required",
		      "q237260:q10":{
		          required: true,
		          email: true
		      }
		    },
		    messages: {
		      "q237260:q1": "Title field is required.",
		      "q237260:q3": "Are you over 18 years of age field is required.",
		      "q237260:q4": "Surname field is required.",
		      "q237260:q5": "Given Name field is required.",
		      "q237260:q10": {
		        required: "Email Address field is required.",
		        email: "Your email address must be in the format of name@domain.com."
		      },
		      "q237260:q11": "Address field is required.",
		      "q237260:q14": "State field is required.",
		      "q237260:q15": "Post Code field is required.",
		      "q237260:q30": "Minimum 1 attachment is required.",
		      "q237260:q35[]": "Declaration field is required."
		    }
		  });
}

