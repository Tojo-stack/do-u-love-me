const yesBtn = document.querySelector(".yes-btn")
const noBtn = document.querySelector(".no-btn")
const result = document.querySelector(".result")

// sons
const yaySfx = new Audio("songs/short-crowd-cheer-6713.mp3")
const noooSfx = new Audio("songs/e-oh-91679.mp3")
const shiningStars = new Audio("songs/Shining Stars.mp3")
shiningStars.loop = true
shiningStars.volume = 1

//demarre la musique shinning après la premiere intéraction
window.addEventListener("click", () => {
    if (shiningStars.paused) shiningStars.play()
}) 

yesBtn.addEventListener("click", () =>{
    
    // affiche le message avec animation
    result.innerHTML = "Yeaaaaah! 😍💗 I love you too My Honey😋🍯!"
    result.style.animation = "fall 1s ease_out"
    result.classList.remove("animate")
    result.classList.add("animate")

    // Quand l'animation du message est termineée=>lance les coeurs
    result.addEventListener("animationend",() =>{
        yaySfx.play()

        // avalanche de coeur
        let duration = 5000
        let interval = setInterval(creatHeart, 200)
        setTimeout(()=> clearInterval(interval),duration)
    },{once: true}) //{once:true} = s'éx"cute une seule fois

})

noBtn.addEventListener("mouseover",()=>{
    noooSfx.currentTime = 0
    noooSfx.play()

    const maxX = window.innerWidth - noBtn.offsetWidth
    const maxY = window.innerHeight - noBtn.offsetHeight
    const x = Math.floor(Math.random() *maxX)
    const y = Math.floor(Math.random() *maxY)

    noBtn.style.position = "fixed"
    noBtn.style.left = `${x}px`
    noBtn.style.top = `${y}px`
})

function creatHeart(){
    const heart = document.createElement("div")
    heart.classList.add("heart")

    // Differents emojis de coeur
    const hearts = ["💗","🖤","🤍","💛"]
    const randomHeart = hearts[Math.floor(Math.random()*hearts.length)]

    // assigner le coeur choisi
    heart.textContent= randomHeart

    // Position horizontale aléatoire
    heart.style.left = Math.random() * window.innerWidth + "px"

    // taille aléatoire
    heart.style.fontSize= (20 + Math.random()* 30) + "px"

    // vitesse aléatoire
    heart.style.animationDuration = (2 + Math.random() * 4) + "s"

    document.body.appendChild(heart)

    // supprimer après animation
    setTimeout(()=>{
        heart.remove()
    }, 6000)
}