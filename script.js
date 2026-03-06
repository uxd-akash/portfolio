 const t1 = gsap.timeline();




 t1.from(" .portfolio-navbar .logo, .portfolio-navbar .navbar-nav .nav-link, .portfolio-navbar button", {

    y: -600,
    delay: 0.5,
    duration: 1,
    opacity: 0,
    // stagger: 1,
})



t1.from(".banner .details-area ", {


    x: -600,
    delay: 0.5,
    duration: 1,
    opacity: 0,
    stagger: 1,

})


t1.from(".banner .banner-img", {


    x: 600,
    delay: 0.5,
    duration: 1,
    opacity: 0,
    stagger: 1,

})



gsap.from("#about h1, #about p", {
    // x: 200,        // Left se right aayega
    y: 300,          // Neeche se upar jayega
    opacity: 0,
    duration: 1,
    // stagger: 1,
    ease: "power3.out",

     scrollTrigger: {
        trigger: "#about",
        start: "top 80%",    // Jab section screen me enter kare
        toggleActions: "play none none none"
        // Sirf ek baar play hoga, pehle nahi
    }
});



gsap.from("#tools-area h1,#tools-area .tools .design,#tools-area .tools .devlopment", {
    // x: 200,        // Left se right aayega
    y: 400,          // Neeche se upar jayega
    opacity: 0,
    duration: 1,
    // stagger: 1,
    ease: "power3.out",

     scrollTrigger: {
        trigger: "#tools-area",
        start: "top 80%",    // Jab section screen me enter kare
        toggleActions: "play none none none"
        // Sirf ek baar play hoga, pehle nahi
    }
});


gsap.from(".design .img1, .devlopment .img1", {

    rotate: 360,
  repeat : -1,
    duration: 12,
  ease: "linear",
    scrollTrigger: ".tools-area"


})

gsap.from("#service-area", {
    // x: 200,        // Left se right aayega
    y: 400,          // Neeche se upar jayega
    opacity: 0,
    duration: 1,
    // stagger: 1,
    ease: "power3.out",

     scrollTrigger: {
        trigger: "#service-area",
        end: "bottom 95%",    // Jab section screen me enter kare
        toggleActions: "play none none none"
        // Sirf ek baar play hoga, pehle nahi
    }
});



gsap.from("#footer-area", {
    // x: 200,        // Left se right aayega
    y: 400,          // Neeche se upar jayega
    opacity: 0,
    duration: 1,
    // stagger: 1,
    ease: "power3.out",

     scrollTrigger: {
        trigger: "#footer-area",
         end: "bottom 95%",    // Jab section screen me enter kare
        toggleActions: "play none none none"
        // Sirf ek baar play hoga, pehle nahi
    }
});

// gsap.from(".copyright", {
//     // x: 200,        // Left se right aayega
//     y: 200,          // Neeche se upar jayega
//     opacity: 0,
//     duration: 1,
//     // stagger: 1,
//     ease: "power3.out",

//      scrollTrigger: {
//         trigger: ".copyright",
//          end: "bottom 90%",    // Jab section screen me enter kare
//         toggleActions: "play none none none"
//         // Sirf ek baar play hoga, pehle nahi
//     }
// });



let menu = document.querySelector(".menulist");
let bars = document.querySelector("#bars");
let closed = document.querySelector(".menulist .close");


bars.addEventListener("click", () => {

  menu.style.display = "block";

  gsap.set(menu, {
    x: 200,



  })

  gsap.to(menu, {
    x: -200,
    duration: 1,
   
  });


})


closed.addEventListener("click", () => {

    gsap.to(menu, {
      x: 200,
      duration: 1,
     
    });
  
  })