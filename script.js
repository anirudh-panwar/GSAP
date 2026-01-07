/*gsap.fromTo(".title",
  { y: -200, opacity: 0 },
  { y: 0, opacity: 1, duration: 2,delay: 2,  ease: "power4.out" }
);

gsap.fromTo(".ops",
  { y: 20, opacity: 0 },
  { y: 0, opacity: 1, delay: 2, duration: 0.8 }
);*/
// Infinite animation for title
gsap.to(".title", {
  y: -20,
  opacity: 0.4,
  duration: 1,
  ease: "power1.inOut",
  repeat: -1,       // infinite loop
  yoyo: true        // back and forth
});

// Infinite animation for operations text
gsap.to(".ops", {
  y: 15,
  opacity: 0.6,
  duration: 1.2,
  ease: "power1.inOut",
  repeat: -1,
  yoyo: true,
  delay: 0.2
});

