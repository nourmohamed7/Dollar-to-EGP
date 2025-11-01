function convertDollar() {
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");

    if(dollar==""){
       result.innerHTML="Enter data";
       return false;
   }else if(isNaN(dollar)){
       result.innerHTML="Enter Number Not Text";
       return false;
   }else if(dollar<0){
       result.innerHTML="Enter Positive Number";
       return false;
   }else if(dollar==0){
       result.innerHTML="Enter Number Greater Than Zero";
       return false;
   }else{
         result.innerHTML= dollar * 47 + " EGP";
    }

    return false;

}