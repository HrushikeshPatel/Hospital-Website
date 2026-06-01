console.log("Dental Clinic Website Loaded");

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

    counter.innerText = '0';

    const updateCounter = () => {

        const target = +counter.getAttribute('data-target');

        const count = +counter.innerText;

        const increment = target / 100;

        if(count < target){

            counter.innerText =
            `${Math.ceil(count + increment)}`;

            setTimeout(updateCounter,20);

        }else{

            counter.innerText = target;

        }

    }

    updateCounter();

});
const faqItems =
document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

const button =
item.querySelector(".faq-question");

button.addEventListener("click",()=>{

item.classList.toggle("active");

});

});
window.addEventListener("scroll",()=>{

const navbar =
document.querySelector(".navbar");

navbar.classList.toggle(
"sticky",
window.scrollY > 50
);

});