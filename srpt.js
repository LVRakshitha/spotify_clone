console.log("Welcome to Spotify");

// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    {songName:"Closer",filepath:"closer.mp3" , coverpath:"closerimg.jpeg"},
    {songName:"kya sunaoon",filepath:"kya sunaoon.mp3" , coverpath:"kya.jpeg"},
    {songName:"jeena jeena",filepath:"jeena jeena.mp3" , coverpath:"closerimg.jpeg"},
    {songName:"kabhi jo baadal barse",filepath:"kabhi jo baadal barse.mp3" , coverpath:"closerimg.jpeg"},
    {songName:"iktara",filepath:"iktara.mp3" , coverpath:"closerimg.jpeg"},
    {songName:"lag ja gale",filepath:"lag ja gale.mp3" , coverpath:"closerimg.jpeg"},
    {songName:"landon tumakda",filepath:"landon tumakda.mp3" , coverpath:"closerimg.jpeg"},
    {songName:"adhuri khani",filepath:"adhuri khani.mp3" , coverpath:"closerimg.jpeg"},
    {songName:"tamasha(agar)",filepath:"tamasha(agar).mp3" , coverpath:"closerimg.jpeg"},
    {songName:"mast magan",filepath:"mast magan.mp3" , coverpath:"closerimg.jpeg"},

]

songItems.forEach((element, i)=>{ 
    element.getElementsByTagName("img")[0].src = songs[i].coverPath; 
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName; 
})
 

// Handle play/pause click
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
})
// Listen to Events
audioElement.addEventListener('timeupdate', ()=>{ 
    // Update Seekbar
    progress = parseInt((audioElement.currentTime/audioElement.duration)* 100); 
    myProgressBar.value = progress;
})

myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
})

const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    })
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=>{ 
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = `songs/${songIndex+1}.mp3`;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    })
})

document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex>=9){
        songIndex = 0
    }
    else{
        songIndex += 1;
    }
    audioElement.src = `songs/${songIndex+1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');

})

document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex<=0){
        songIndex = 0
    }
    else{
        songIndex -= 1;
    }
    audioElement.src = `songs/${songIndex+1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
})











// console.log("welcome to spotify");

// //initialize the varialbes
// let songIndex =0;
// let audioElement = new Audio("closer.mp3");
// let masterplay = document.getElementById('masterPlay');
// let myProgressBar = document.getElementById('myProgressBar');
// let gif = document.getElementById('gif');
// let masterSongName = document.getElementById('masterSongName');
// let songItems = Array.from(document.getElementById('songItem'));


// let songs = [
//     {songname:"Closer",filepath:"closer.mp3" , coverpath:"closerimg.jpeg"},
//     {songname:"kya sunaoon",filepath:"kya sunaoon.mp3" , coverpath:"kya.jpeg"},
//     {songname:"jeena jeena",filepath:"jeena jeena.mp3" , coverpath:"closerimg.jpeg"},
//     {songname:"kabhi jo baadal barse",filepath:"kabhi jo baadal barse.mp3" , coverpath:"closerimg.jpeg"},
//     {songname:"iktara",filepath:"iktara.mp3" , coverpath:"closerimg.jpeg"},
//     {songname:"lag ja gale",filepath:"lag ja gale.mp3" , coverpath:"closerimg.jpeg"},
//     {songname:"landon tumakda",filepath:"landon tumakda.mp3" , coverpath:"closerimg.jpeg"},
//     {songname:"adhuri khani",filepath:"adhuri khani.mp3" , coverpath:"closerimg.jpeg"},
//     {songname:"tamasha(agar)",filepath:"tamasha(agar).mp3" , coverpath:"closerimg.jpeg"},
//     {songname:"mast magan",filepath:"mast magan.mp3" , coverpath:"closerimg.jpeg"},

// ]

// songItems.forEach((element)=>{
//     element.getElementsByTagName('img')[0].src=songs[i].coverpath;
//     element.getElementByClassName('songName')[0].innerText = songs[i].songname;
// })


// audioElement.play();

// // Handle play/pause 
// masterplay.addEventListener('click',()=>{
//     if(audioElement.paused || audioElement.currentTime<=0){
//         audioElement.play();
//         masterplay.classList.remove('fa-circle-play');
//         masterplay.classList.add('fa-circle-pause');
//         gif.style.opacity=1;
        
//     }
//     else{
//         audioElement.pause();
//         masterplay.classList.remove('fa-circle-pause');
//         masterplay.classList.add('fa-circle-play');
//         gif.style.opacity=0;
//     }
// })

// //listen to events
// audioElement.addEventListener('timeupdate',()=>{
//     // console.log('timeupdate');
//     //update seekbar
//     progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
//     // console.log(progress);
//     myProgressBar.value = progress;
// })

// myProgressBar.addEventListener('change',()=>{
//      audioElement.currentTime= myProgressBar.value *  audioElement.duration/100;
// })
// const makeAllPlays = ()=>{
//     Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
//         element.classList.add('fa-circle-pause');
//         element.classList.add('fa-circle-play');
//     })

// }

// Array.from(document.getElementByClassName('songItemPlay')).forEach((element)=>{
//     element.addEventListener('click'),()=>{
       
//         console.log(e.target);
//         makeAllPlays();
        
//         songIndex = parseInt(e.target.id);
//         masterSongName.innerText = songs[songIndex].songname;
//         e.target.classList.remove('fa-circle-play');
//         e.target.classList.add('fa-circle-pause');
//         audioElement.src='${songIndex+1}.mp3';
//         audioElement.currentTime=0;
//         audioElement.play();
//         gif.style.opacity=1;
//         masterplay.classList.remove('fa-circle-play');
//         masterplay.classList.add('fa-circle-pause');
//     }
// })

// document.getElementById('next').addEventListener('click',()=>{
//     if(songIndex>=9){
//         songIndex=0;
//     }
//     else{
//         songIndex+=1;
//     }
//     audioElement.src='${songIndex+1}.mp3';
//     masterSongName.innerText = songs[songIndex].songname;
//     audioElement.currentTime=0;
//         audioElement.play();
//         masterplay.classList.remove('fa-circle-play');
//         masterplay.classList.add('fa-circle-pause');
   
// })

// document.getElementById('previous').addEventListener('click',()=>{
//     if(songIndex<=0){
//         songIndex=0;
//     }
//     else{
//         songIndex-=1;
//     }
//     audioElement.src='${songIndex+1}.mp3';
//     masterSongName.innerText = songs[songIndex].songname;
//     audioElement.currentTime=0;
//         audioElement.play();
//         masterplay.classList.remove('fa-circle-play');
//         masterplay.classList.add('fa-circle-pause');
   
// })

