gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

ScrollSmoother.create({
  wrapper: "#smooth-wrapper",
  content: "#smooth-content",
  smooth: 4,            // Smoothness (higher is slower)
  effects: true,          // Enable data-speed & data-lag
});


let isShortHeight = window.screen.height < 1050;  // this is only tp make animation acccording to screen height but not requrired..
                                                  // you can remove or change this value according to your requrement
// console.log(window.screen.height);

window.addEventListener("load", () => {
    gsap.to(".splash", {
      opacity: 0,
      duration: 1.5,
      delay: 3,
      onComplete: () => {
        document.querySelector(".splash").style.display = "none";
        gsap.to(".hero-content-container", {
          opacity: 1,
          duration: 1.5,
          ease: "power3.out"
        });
      }
    });
});

ScrollTrigger.matchMedia({
  "(min-width: 991px)": function () {

    // ✅ Animasi baru untuk hero section
    gsap.timeline({
      scrollTrigger: {
        trigger: ".wrapper",
        start: "top top",
        end: "+=150%",
        pin: true,
        scrub: true,
      }
    })
    .to(".image-container img", {
      scale: 2,
      z: 350,
      transformOrigin: "center center",
      ease: "power1.inOut"
    })
    .to(
      ".section.hero",
      {
        scale: 1.1,
        transformOrigin: "center center",
        ease: "power1.inOut"
      },
      "<"
    )
    .to(
      ".left-text",
      {
        x: "-200%",
        opacity: 0,
        ease: "power1.inOut"
      },
      "<"
    )
    .to(
      ".right-text",
      {
        x: "200%",
        opacity: 0,
        ease: "power1.inOut"
      },
      "<"
    )
    .to(
      ".hero-logo-container",
      {
        rotationY: 180, // Berputar 180 derajat
        filter: "blur(5px)", // Efek blur
        opacity: 0, // Menghilang
        ease: "power1.inOut"
      },
      "<"
    );

    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section2',
        start: 'top bottom',
        end: 'center center',
        scrub: true,
      },
      y: '85vh',
      x: '18vw',
      width: '32vw',
      rotate: 90,
      ease: 'power1.inOut',
      immediateRender: false
    });

    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section3',
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: true,
      },
      y: '218vh',
      x: '-10vw',
      rotate: 15,
      width: '24vw',
      ease: 'power1.inOut',
      immediateRender: false
    });

    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section4',
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: true,
      },
      y: '333vh',
      x: '12vw',
      rotate: 180,
      width: '28vw',
      ease: 'power1.inOut',
      immediateRender: false
    });
    
    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section5',
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: true,
      },
      y: '430vh',
      x: '-14vw',
      rotate: 270,
      width: '30vw',
      ease: 'power1.inOut',
      immediateRender: false
    });

    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section6',
        start: 'top bottom',
        end: 'center center',
        scrub: true,
      },
      y: '550vh',
      x: '18vw',
      rotate: 45,
      width: '32vw',
      ease: 'power1.inOut',
      immediateRender: false
    });

    gsap.from('#section2 .heading', {
      scrollTrigger: {
        trigger: '#section2',
        start: 'top bottom',
        end: 'center center',
        scrub: true,
      },
      y: '140%',
      ease: 'power1.inOut',
    });

    gsap.from('#section3 .heading', {
      scrollTrigger: {
        trigger: '#section3',
        start: 'top bottom',
        end: 'center bottom',
        scrub: true,
      },
      y: '140%',
      ease: 'power1.inOut',
    });

    gsap.from('#section4 img', {
      scrollTrigger: {
        trigger: '#section4',
        start: 'top bottom',
        end: 'center center',
        scrub: true,
      },
      width: 0,
      opacity: 0,
      ease: 'power1.inOut',
    });

    gsap.from('#section6 .content-wrapper', {
      scrollTrigger: {
        trigger: '#section6',
        start: 'top bottom',
        end: 'center center',
        scrub: true,
      },
      y: '40%',
      duration: 2,
      ease: 'power1.inOut',
    });

    // hero section text animation
    let split = SplitText.create('#section1 .heading', {
      type: 'chars, words, lines',
      mask: 'lines'
    });

    gsap.from(split.chars, {
      opacity: 0,
      yPercent: 100,
      stagger: 0.02,
      ease: 'power1.inOut',
    })

    gsap.to(split.lines, {
      scrollTrigger: {
        trigger: '#section1',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
      scale: 1.5,
      ease: 'power1.inOut',
    })
  }
});