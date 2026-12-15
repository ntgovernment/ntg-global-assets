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
