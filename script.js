let form=document.getElementById("contact-form");
form.addEventListener("submit",function(event){
  event.preventDefault();
  let name=document.getElementById("name").value;
  let email=document.getElementById("email").value;
  let subject=document.getElementById("subject").value;
  let message=document.getElementById("message").value;
  if(name===""||email===""||subject===""||message===""){
    alert("Please fill in all fields!");
  } else {
    document.getElementById("success-message").innerText="Message sent successfully!";
    form.reset();
  }
});