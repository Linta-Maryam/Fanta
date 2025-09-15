// ✅ Timeline for Section Two
var tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".two",
    start: "0% 95%",
    end: "70% 60%",
    scrub: true,
    // markers: true,
  }
});

// Fanta bottle
tl.fromTo("#fanta",
  { top: "20%", left: "35%", width: "34%" },   // starting values
  { top: "110%", left: "5%", width: "34%" }    // ending values
);

// Orange main
tl.fromTo("#orange",
  { top: "60%", right: "32%", width: "20%" },
  { top: "160%", left: "80%", width: "20%" }
);

// Orange2
tl.fromTo("#orange2",
  { top: "10%", left: "32%", width: "15%" },
  { top: "150%", left: "23%", width: "15%" }
);

// Leaf
tl.fromTo("#leaf",
  { top: "10%", left: "0%", rotate: "90deg" },
  { top: "100%", left: "70%", rotate: "180deg" }
);

// Leaf2
tl.fromTo("#leaf2",
  { top: "60%", left: "70%", rotate: "-70deg" },
  { top: "120%", left: "2%", rotate: "130deg" }
);


// ✅ Timeline for Section Three
var tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".three",
    start: "0% 95%",
    end: "20% 50%",
    scrub: true,
    // markers: true,
  }
});

// Sprite card entrance
tl2.fromTo(".orr1",
  { rotate: "-90deg", x: "-200%", y: "100%" },   // start offscreen left-bottom
  { rotate: "0deg", x: "0%", y: "0%" },          // land centered
  "ca"
);

tl2.fromTo("#sprite",
  { rotate: "-90deg", x: "-200%", y: "100%" },
  { rotate: "0deg", x: "0%", y: "0%" },
  "ca"
);

// Coca-Cola card entrance
tl2.fromTo(".orr2",
  { rotate: "90deg", x: "200%", y: "100%" },     // start offscreen right-bottom
  { rotate: "0deg", x: "0%", y: "0%" },          // land centered
  "ca"
);

tl2.fromTo("#coca",
  { rotate: "90deg", x: "200%", y: "100%" },
  { rotate: "0deg", x: "0%", y: "0%" },
  "ca"
);


// Orange2 moves again
tl2.fromTo("#orange2",
  { left: "23%", top: "150%", width: "15%" },
  { left: "43%", top: "200%", width: "15%" },
  "ca"
);

// Fanta adjusts size/position
tl2.fromTo("#fanta",
  { left: "5%", top: "110%", width: "34%" },
  { left: "35%", top: "205%", width: "30%" },
  "ca"
);
