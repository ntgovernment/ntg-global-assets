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

/**
    * Validation - Online antisocial behaviour complaint form (Id: #238250)
    * 
    * 
    * @requires jQuery and plugins.js
    *
*/
function onlineAntisocialBehaviourComplaintForm(){

		  $("#form_email_238251").validate({
		    errorElement: "p",
		    errorPlacement:function(error,element){
		                   error.appendTo(element.parent().parent().before());
		              },
		    rules: {
		      "q238251:q11": "required",
		      "q238251:q12":"required",
		      "q238251:q13":"required",
		      "q238251:q24":"required",
		      "q238251:q26[]":"required",
                      "q238251:q5":{
                         required: false,
                         number: true,
                      },
                      "q238251:q6":{
                         required: false,
                         number: true,
                      },
                      "q238251:q7":{
                         required: false,
                         number: true,
                      },
                      "q238251:q8":{
                         required: false,
                         number: true,
                      },
                      "q238251:q20":{
                         required: false,
                         number: true,
                      },
                      "q238251:q23":{
                         required: false,
                         number: true,
                      }
		    },
		    messages: {
		      "q238251:q11": "Residential Address of the Property field is required.",
		      "q238251:q12": "Nature of the complaint/incident field is required.",
		      "q238251:q13": "Have you previously lodged a complaint with Department of Housing about the tenant or property? - you must select at least 1.",
		      "q238251:q24": "Have you reported the behaviour to the police? field is required.",
		      "q238251:q26[]": "I declare that to the best of my knowledge, the information provided is true and correct field is required.",
                      "q238251:q5": {
                        number: "Postcode must be a valid numeric value.",
                      },
                      "q238251:q6": {
                        number: "Home Phone must be a valid numeric value.",
                      },
                      "q238251:q7": {
                        number: "Work Phone must be a valid numeric value.",
                      },
                      "q238251:q8": {
                        number: "Mobile Phone must be a valid numeric value.",
                      },
                      "q238251:q20": {
                        number: "Witness 1 Phone Number must be a valid numeric value.",
                      },
                      "q238251:q23": {
                        number: "Witness 2 Phone Number must be a valid numeric value."
                      },
                    }
                    
		  });
}


/**
    * Validation - Territory Families Submission Form (Id: #212683)
    * 
    * 
    * @requires jQuery and plugins.js
    *
*/
function territoryFamiliesSubmissionForm(){

		  $("#form_email_212684").validate({
		    errorElement: "p",
		    errorPlacement:function(error,element){
		                   error.appendTo(element.parent().parent().before());
		              },
		    rules: {
		      "q212684:q1": "required",
		      "q212684:q2[]":"required",
		      "q212684:q3":"required",
		      "q212684:q13":"required",
		      "q212684:q14":"required",
		      "q212684:q15":"required",
		      "q212684:q4":{
		          required: true,
		          email: true
		      }
		    },
		    messages: {
		      "q212684:q1": "This field is required. Please enter a value.",
		      "q212684:q2[]": "Please select a contribution type.",
		      "q212684:q3": "This field is required. Please enter a value.",
		      "q212684:q13": "This field is required. Please enter a value.",
		      "q212684:q4": {
		        required: "Email Address field is required.",
		        email: "Your email address must be in the format of name@domain.com."
		      },
		      "q212684:q14": "Please select a Yes or No option.",
		      "q212684:q15": "Please select a Yes or No option"
		  	}
		  });
}
