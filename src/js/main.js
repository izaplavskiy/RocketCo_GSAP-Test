import '../sass/style.scss'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import lottie from 'lottie-web'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.defaults({ markers: true })

// Lottie
const lottieAnimation = lottie.loadAnimation({
    container: document.getElementById('lottie-bg'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: 'base.json',
})

lottieAnimation.addEventListener('DOMLoaded', () => {
    const playhead = { frame: 0 }

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.lottie-section',
            start: 'top top',
            end: '+=' + window.innerHeight * 3,
            scrub: true,
            pin: true,
            anticipatePin: 1,
        },
    })

    tl.to(
        playhead,
        {
            frame: lottieAnimation.totalFrames - 1,
            ease: 'none',
            onUpdate: () => lottieAnimation.goToAndStop(playhead.frame, true),
            duration: 1, // Занимает 100% времени скролла (все 300%)
        },
        0,
    )

    tl.to('.lottie-section', { backgroundColor: '#A9472C' }, 0.33).to(
        '.lottie-section',
        { backgroundColor: '#E6D2B5' },
        0.66,
    )

    // ZOOM
    const zoomTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.zoom-block',
            start: 'top top',
            end: '150%',
            scrub: true,
            pin: true,
        },
    })

    zoomTl.to('.mask-layer', {
        scale: 10,
        ease: 'none',
        duration: 0.9,
    })

    zoomTl.to({}, { duration: 0.6 })

    ScrollTrigger.refresh()
})

const panels = gsap.utils.toArray('.panel')

panels.forEach((panel, i) => {
    ScrollTrigger.create({
        trigger: '.lottie-section',
        start: () => `${i * window.innerHeight} top`,
        end: () => `${(i + 1) * window.innerHeight} top`,
        onEnter: () => setActive(i),
        onEnterBack: () => setActive(i),
    })
})

function setActive(i) {
    panels.forEach((p) => p.classList.remove('active'))
    panels[i].classList.add('active')
}
