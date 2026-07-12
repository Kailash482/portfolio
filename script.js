/* =====================================================
   PORTFOLIO WEBSITE
   script.js
===================================================== */

// ==========================================
// Smooth Scroll for Navigation
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ==========================================
// Active Navigation Link
// ==========================================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-150;

        const sectionHeight=section.clientHeight;

        if(pageYOffset>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active");

        }

    });

});

// ==========================================
// Navbar Background on Scroll
// ==========================================

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        header.style.background="rgba(15,23,42,.98)";

        header.style.boxShadow="0 5px 15px rgba(0,0,0,.3)";

    }

    else{

        header.style.background="rgba(15,23,42,.90)";

        header.style.boxShadow="none";

    }

});

// ==========================================
// Scroll Reveal Animation
// ==========================================

const revealElements=document.querySelectorAll(

".skill-card,.project-card,.education-card,.about-content"

);

const reveal=()=>{

    revealElements.forEach(el=>{

        const windowHeight=window.innerHeight;

        const top=el.getBoundingClientRect().top;

        const visible=120;

        if(top<windowHeight-visible){

            el.classList.add("show");

        }

    });

};

window.addEventListener("scroll",reveal);

reveal();

// ==========================================
// Typing Effect
// ==========================================

const typingText=document.querySelector(".hero-content h3");

const roles=[

"Web Developer",

"Frontend Developer",

"React Developer",

"Java Developer"

];

let roleIndex=0;

let charIndex=0;

let isDeleting=false;

function typeEffect(){

    const currentRole=roles[roleIndex];

    if(isDeleting){

        typingText.textContent=currentRole.substring(0,charIndex--);

    }

    else{

        typingText.textContent=currentRole.substring(0,charIndex++);

    }

    if(!isDeleting && charIndex===currentRole.length+1){

        isDeleting=true;

        setTimeout(typeEffect,1200);

        return;

    }

    if(isDeleting && charIndex===0){

        isDeleting=false;

        roleIndex++;

        if(roleIndex>=roles.length){

            roleIndex=0;

        }

    }

    setTimeout(typeEffect,isDeleting?60:120);

}

typeEffect();

// ==========================================
// Back To Top Button
// ==========================================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ==========================================
// Skill Card Hover Animation
// ==========================================

const skills=document.querySelectorAll(".skill-card");

skills.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-12px) scale(1.05)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});

// ==========================================
// Footer Year
// ==========================================

const year=new Date().getFullYear();

const footer=document.querySelector("footer p");

if(footer){

footer.innerHTML=`© ${year} Kailash Baghel | All Rights Reserved`;

}

// ==========================================
// Console Message
// ==========================================

console.log(

"Portfolio Designed & Developed by Kailash Baghel"

);