let email=document.querySelector("#email"); 
let password=document.querySelector("#password");
let loginBtn=document.querySelector("#sign_in");

// بستدعي البينات اللي اتخزنت في الريجستر
let getemail=localStorage.getItem("email");
let getPassword=localStorage.getItem("password");

loginBtn.addEventListener("click",function(e){
    e.preventDefault();   // علشان ميعملش ريفريش للصفحة

if(email.value==="" || password.value===""){
    alert("please fill data");}
else{
    if(getemail=== email.value.trim() && getPassword === password.value.trim() ){
       
setTimeout( () => {
    window.location="index.html"},1500 )
       localStorage.setItem("isLoggedIn","true")
         document.getElementById("cartIcon").style.display = "block";
    document.getElementById("logout").style.display = "block";
    }

    else{

        alert(" email or password is incorrect");
       
    }
}


})

// ///////////////////////////////////////////////////////////////////////////////////////
