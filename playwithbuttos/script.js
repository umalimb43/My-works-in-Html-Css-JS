const btn = document.querySelectorAll('.btn');


//Add click Event for all buttons
for (let i=0; i<btn.length; i++){
    btn[i].addEventListener("click", function(e){
        //Add styles for the clicked button.
        btn[i].classList.toggle('button-clicked');
        btn[i].firstElementChild.classList.toggle('icon-clicked');
    })
}