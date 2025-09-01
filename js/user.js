let userInfo= document.querySelector("#user-info");
let userData= document.querySelector("#user");
let links=document.querySelector("#links");

if(localStorage.getItem("fname")&&localStorage.getItem("lname")){
    links.remove()
    userInfo.style.display="flex"
    userData.innerHTML="Hello,"+" "+localStorage.getItem("fname");
   
}
let logOutBtn=document.querySelector("#logout");
logOutBtn.addEventListener("click", function(){
    localStorage.clear();
    // localStorage.removeItem("isLoggedIn")
    setTimeout(() => {
    window.location="login.html"}
,1500);})

// ///////////////////////////////////////////////////////////////
      

