$(document).ready(function(){

    $(".container-chargement").fadeOut("slow");

    $(".hamburger-menu , .header-lien").click(function(){
        $(".hamburger-menu .barre:nth-child(2),.barre:nth-child(1)").toggleClass("bye");
        $(".bloc-lien-header").toggleClass("header-hide");
    })

    gsap.to("header",{
        scrollTrigger : {
            trigger : "body",
            // markers : true,
            start : "1% 0%",
            end : "100% 100%",
            // scrub : true,
            toggleActions: "play reverse play reverse"
        },
        backgroundColor : "Black",
        duration : 0

    })

    gsap.from(".flingue",{
        scrollTrigger : {
            trigger : ".flingue",
            // markers : true,
            start : "0% 90%",
            end : "100% 100%",
            // scrub : true,
            toggleActions: "play none none none"
        },
        x : "-110%"
    })

    gsap.from(".voiture",{
        scrollTrigger : {
            trigger : ".voiture",
            // markers : true,
            start : "0% 90%",
            end : "100% 100%",
            //scrub : true,
            toggleActions: "play none none none"
        },
        x : "110%"
    })

    gsap.from(".mechant",{
        scrollTrigger : {
            trigger : ".mechant",
            // markers : true,
            start : "0% 80%",
            end : "50% 100%",
            //scrub : true,
            toggleActions: "play none none none"
        },
        x : "110%"
    })

    gsap.from(".rami",{
        scrollTrigger : {
            trigger : ".voiture",
            // markers : true,
            start : "100% 90%",
            end : "100% 70%",
            // scrub : true,
            toggleActions: "play none none none"
        },
        y : "110%"
    })

    // SNAP
    

})