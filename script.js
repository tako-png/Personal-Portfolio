const langButton=document.getElementById("LangSwap");
let currentLang="en";
langButton.addEventListener("click",function(){
    currentLang=currentLang=== "en" ? "ka":"en";
    const elements=document.querySelectorAll("[data-en]");
    elements.forEach((el) =>{
    el.innerHTML = el.getAttribute(`data-${currentLang}`);

});
langButton.textContent=currentLang==="en"?"ka":"en";
});
