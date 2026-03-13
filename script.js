function exploreSalon(){

document.querySelector(".about").scrollIntoView({
behavior:"smooth"
});

}


/* Booking */

function submitBooking(event){

event.preventDefault();

document.getElementById("success").innerText =
"Your appointment has been successfully booked!";

}


/* Services appear one by one */

const services = document.querySelectorAll(".service");

window.addEventListener("scroll",()=>{

const trigger = window.innerHeight * 0.8;

services.forEach((service,index)=>{

const top = service.getBoundingClientRect().top;

if(top < trigger){

setTimeout(()=>{

service.classList.add("show");

},index*300);

}

});

});