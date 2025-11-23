let m = document.querySelector('main')
let btn = document.querySelector("button")
let box = [
  "Hey, I'm Jitender 😎",
  "Frontend Developer Jitender here!",
  "NeonBiro 3D Creator 🔥",
  "Horror Script Writer 👻",
  "Flutter App Builder 📱",
  "BGMI Competitive Gamer 🎮",
  "Pulsepoint Podcast Editor 🎤",
  "Tech Enthusiast Jitender 🚀",
  "Hardworking & Consistent 🔥",
  "Future TCS Developer 💼"
];


btn.addEventListener('click', function(){
    let h1 = document.createElement('h1')
    let a = Math.floor(Math.random()*box.length)

    let x = Math.random()*100
    let y = Math.random()*100
    let r = Math.random()*360

    h1.innerHTML = box[a]
    h1.style.left = x + '%'
    h1.style.top = y + '%'
    h1.style.rotate = r+ 'deg'

    h1.style.color= 'white'
    h1.style.position ='absolute'

    m.appendChild(h1)
    

    console.log(h1)
})