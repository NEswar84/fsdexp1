document.addEventListener("DOMContentLoaded",function(){
    let button = document.getElementById("my button");
    button.addEventListener('click',function(){
        let text = document.getElementById("text");
        text.textcontent ="the text has been changed!";
        text.style.color = "green"
    
    });
});