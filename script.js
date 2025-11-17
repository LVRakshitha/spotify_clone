console.log("Welcome to Spotify");

let songIndex = 0;
let audioElement = new Audio('closer.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    {songName:"Closer",filepath:"closer.mp3" , coverpath:"closerimg.jpeg"},
    {songName:"Kya Sunaoon",filepath:"kya sunaoon.mp3" , coverpath:"kyaS.jpeg"},
    {songName:"Jeena Jeena",filepath:"jeena jeena.mp3" , coverpath:"jeena.jpeg"},
    {songName:"Kabhi Jo Baadal Barse",filepath:"kabhi jo baadal barse.mp3" , coverpath:"kyaS.jpeg"},
    {songName:"Iktara",filepath:"iktara.mp3" , coverpath:"iktara.jpg"},
    {songName:"Lag Ja Gale",filepath:"lag ja gale.mp3" , coverpath:"lag ja.jpeg"},
    {songName:"Landon Tumakda",filepath:"landon tumakda.mp3" , coverpath:"landon.jpg"},
    {songName:"Adhuri Khani",filepath:"adhuri khani.mp3" , coverpath:"adhuri.jpeg"},
    {songName:"Tamasha(agar)",filepath:"tamasha(agar).mp3" , coverpath:"tamasha.jpg"},
    {songName:"Mast Magan",filepath:"mast magan.mp3" , coverpath:"mast-magan.webp"},
    
]

songItems.forEach((element, i)=>{ 
    element.getElementsByTagName("img")[0].src = songs[i].coverpath; 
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
    // Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        Array.from(document.getElementsByClassName('songItem')).forEach((element)=>{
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
        audioElement.src = `${songIndex+1}.mp3`;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    })
})

document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex >= songs.length - 1){
        songIndex = 0;
    }
    else{
        songIndex += 1;
    }
    audioElement.src = songs[songIndex].filepath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
})

document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex <= 0){
        songIndex = songs.length - 1;
    }
    else{
        songIndex -= 1;
    }
    audioElement.src = songs[songIndex].filepath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
})

