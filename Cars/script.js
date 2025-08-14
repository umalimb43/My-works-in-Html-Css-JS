//toggle menu button
function toggleMenu(){
    const menu = document.querySelector('.menu');
    const nav = document.querySelector('.nav');
    menu.classList.toggle('active');
    nav.classList.toggle('active');
}

// Change the background video when click on the gallery imgages
function changeVideo(name){
    const bgVideoList = document.querySelectorAll('.bg-video');
    const trailers =  document.querySelectorAll('.trailers');
    const models =  document.querySelectorAll('.model');
    
    // JS higher order array function foreEach this is easier to do the mapping.

    bgVideoList.forEach(video =>{
        video.classList.remove('active');
        if(video.classList.contains(name)){
            video.classList.add('active');
        }
    });

    // mapping model name change
    models.forEach(model =>{
        model.classList.remove('active');
        if(model.classList.contains(name)){
            model.classList.add('active');
        }
    });

     // mapping trailer video change
     trailers.forEach(trailers =>{
        trailers.classList.remove('active');
        if(trailers.classList.contains(name)){
            trailers.classList.add('active');
        }
    });
}

// change the play and pause button on click evnet\

function toggleplay(){
    const play = document.querySelector('.play');
    const pause = document.querySelector('.pause');
play.classList.toggle('active');
pause.classList.toggle('active');
}
//Video Play and Pause
function pauseVideo(){
    const bgVideoList = document.querySelectorAll('.bg-video');
    bgVideoList.forEach(video =>{
        video.pause();
    });
    toggleplay()
}
function playVideo(){
    const bgVideoList = document.querySelectorAll('.bg-video');
    bgVideoList.forEach(video =>{
        video.play();
    });
    toggleplay()
}


