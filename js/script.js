const menuBtn = document.querySelector(".menuBtn");
const popup = document.querySelector(".popup");
const overlay = document.querySelector(".overlay");
const body = document.querySelector("body");

overlay.setAttribute("aria-hidden", "true")
menuBtn.setAttribute("aria-expanded", "false")
function show(){
   let openedMenu = menuBtn.classList.contains("openedLogo")

   if(openedMenu){
    menuBtn.setAttribute("aria-expanded", "false")
   }else{
      menuBtn.setAttribute("aria-expanded", "true")
      
   }
    menuBtn.classList.toggle("openedLogo")
    body.classList.toggle("noScroll")
    overlay.classList.toggle("filterB")
    overlay.setAttribute("aria-hidden", "false")
    popup.classList.toggle("displayFlex")


}
menuBtn.addEventListener("click", show);