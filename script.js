const button = document.querySelector("button");
const popup = document.querySelector(".popup");
const overlay = document.querySelector(".overlay");
const body = document.querySelector("body")

button.classList.add("menuLogo")
function menu(){
    
    const opened = button.classList.contains("openedLogo")
    
   if(opened){
button.classList.add("menuLogo")
body.classList.remove("noScroll")
button.classList.remove("openedLogo")
popup.classList.remove("displayFlex")
overlay.classList.remove("filterB")
   }

   else if(!opened){
    button.classList.add("openedLogo")
    body.classList.add("noScroll")
    overlay.classList.add("filterB")
    popup.classList.add("displayFlex")
    button.classList.remove("menuLogo")
   }
}