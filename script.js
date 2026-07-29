// ================================
// PRELOADER
// ================================

window.addEventListener("load", () => {
    const loader = document.getElementById("preloader");

    if(loader){
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        },600);
    }
});


// ================================
// AOS
// ================================

AOS.init({
    duration:1000,
    once:true
});


// ================================
// TYPING EFFECT
// ================================

const typingElement = document.querySelector(".typing");

if(typingElement){

new Typed(".typing",{

strings:[
"BCA Graduate",
"HR Operations Aspirant",
" The EX President of Student club of IT Department  ",
"Management Enthusiast"
],

typeSpeed:80,
backSpeed:50,
backDelay:1500,
loop:true

});

}


// ================================
// PARTICLES
// ================================

if(document.getElementById("particles-js")){

particlesJS("particles-js",{

particles:{

number:{
value:80
},

color:{
value:"#38bdf8"
},

shape:{
type:"circle"
},

opacity:{
value:0.4
},

size:{
value:3
},

line_linked:{
enable:true,
distance:150,
color:"#38bdf8",
opacity:0.3,
width:1
},

move:{
enable:true,
speed:2
}

},

interactivity:{

detect_on:"canvas",

events:{

onhover:{
enable:true,
mode:"repulse"
},

onclick:{
enable:true,
mode:"push"
}

}

},

retina_detect:true

});

}



// ================================
// STICKY NAVBAR
// ================================

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

navbar.classList.add("sticky");

}else{

navbar.classList.remove("sticky");

}

});




// ================================
// ACTIVE NAVBAR
// ================================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".navbar a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(window.pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});




// ================================
// SMOOTH SCROLL
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});




// ================================
// SCROLL TO TOP
// ================================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="flex";

}else{

topBtn.style.display="none";

}

});

if(topBtn){

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}




// ================================
// CONTACT FORM
// ================================

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

const name=form.querySelector('input[type="text"]').value.trim();

const email=form.querySelector('input[type="email"]').value.trim();

const message=form.querySelector("textarea").value.trim();

if(name===""||email===""||message===""){

alert("Please fill all required fields.");

return;

}

alert("Thank you! Your message has been submitted.");

form.reset();

});

}




// ================================
// MOBILE MENU AUTO CLOSE
// ================================

const menuLinks=document.querySelectorAll(".navbar-collapse a");

const menu=document.querySelector(".navbar-collapse");

menuLinks.forEach(link=>{

link.addEventListener("click",()=>{

if(menu.classList.contains("show")){

new bootstrap.Collapse(menu).hide();

}

});

});




// ================================
// BUTTON HOVER EFFECT
// ================================

document.querySelectorAll(".btn1,.btn2").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="scale(1)";

});

});




// ================================
// PROFILE IMAGE ANIMATION
// ================================

const profile=document.querySelector(".profile");

if(profile){

window.addEventListener("mousemove",(e)=>{

let x=(window.innerWidth/2-e.pageX)/40;

let y=(window.innerHeight/2-e.pageY)/40;

profile.style.transform=`rotateY(${x}deg) rotateX(${y}deg)`;

});

}




// ================================
// FADE IN ELEMENTS
// ================================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".card,.skill-card,.project-card,.paper,.lead-card").forEach(el=>{

observer.observe(el);

});




// ================================
// CURRENT YEAR
// ================================

const year=document.getElementById("year");

if(year){

year.textContent=new Date().getFullYear();

}

