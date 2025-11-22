const lob = [
    "1. General Liability \n South Carolina",
    "2. Worker's Compensation \n North Carolina",
    "3. Fire, Theft, Property  \n All States except Hawai",
  ];
  
  document.addEventListener("DOMContentLoaded", function () {
    document
      .querySelector(".lob-btn")
      .addEventListener("click", function () {
        for (var i = 0; i < lob.length; i++) {
          var lobs = lob[i];
          alert(lobs);
        }
      });
    })



    function validform(){
      /* errmessage*/
      var errormessage=""
      /* firstname*/
      if(document.getElementById('fname').value==""){
       errormessage += "enter your firstname \n";
       document.getElementById("fname").style.borderColor="red";
       alert("This is the required field");
       return false;
      }
      /* lastname*/
  else if(document.getElementById('lname').value==""){
          errormessage += "enter your lastname \n";
          document.getElementById("lname").style.borderColor="red";
          document.getElementById("fname").style.borderColor="white";
          alert("This is the required field");
          return false;
         }
      /* email*/
   else if(document.getElementById('email').value==""){
          errormessage += "enter your email \n";
          document.getElementById("email").style.borderColor="red";
          document.getElementById("lname").style.borderColor="white";
          alert("You must enter a valid email address");
          return false;
         }
         /* phone*/
         else if(document.getElementById('phone').value==""){
          errormessage += "enter your phone \n";
          document.getElementById("email").style.borderColor="white";
          return false;
         }
       if(errormessage !=""){
          alert(errormessage);
         return false;
         }
  
  
         
         var valid=false;
         /* phone checkbox and email checkbox*/
         if (
          document.getElementById("chkemail").checked){
           
            valid=true;
          }
         else if (document.getElementById("chkphone").checked){
          
                   valid =true;
          }
          if (valid) {
                  alert("Thank you for your feedback "+fname.value+"\n Someone will contact you shortly by email");
                  } else if (!valid) {
                  alert("Please check one - email or phone");
                  return false;
                 } else return true;
                }

    

   