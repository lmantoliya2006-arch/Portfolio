function validateForm(){
  let phone = document.getElementById("phone").value;

  if(phone.length != 10 || isNaN(phone)){
    document.getElementById("alert").innerHTML =
    "<div class='alert alert-danger'>Invalid phone number</div>";
    return false;
  }

  document.getElementById("alert").innerHTML =
  "<div class='alert alert-success'>Submitted successfully</div>";

  return true; // FIXED
}