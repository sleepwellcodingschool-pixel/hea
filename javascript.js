console.clear();
gsap.registerPlugin(ScrollTrigger);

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
  );
});