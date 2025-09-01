let fname=document.querySelector("#fname");
let lname=document.querySelector("#lname");
let email=document.querySelector("#email"); 
let password=document.querySelector("#password");
let registerBtn=document.querySelector("#sign_up");
registerBtn.addEventListener("click",function(e){
    e.preventDefault();   // علشان ميعملش ريفريش للصفحة
if(fname.value==="" || lname.value==="" || email.value==="" || password.value===""){
    alert("please fill data");}
    else{localStorage.setItem("fname",fname.value);
        localStorage.setItem("lname",lname.value);
    localStorage.setItem("email",email.value); 
    localStorage.setItem("password",password.value);
     
    setTimeout( () => {
window.location="login.html"},1500 )

}

})
