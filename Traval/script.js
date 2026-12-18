let searchInput = document.getElementById("searchInput");
let searchBtn = document.getElementById("searchBtn");
let places = document.querySelectorAll(".place-card");
let noResult = document.getElementById("noResult");
let clearBtn = document.getElementById("clearBtn");
let modal = document.querySelector(".destinations_modal");
let closeBtn = document.querySelectorAll(".closeModal");
let viewBtns = document.querySelectorAll(".viewBtn");
let modalImage = document.getElementById("modalImage");
let modalTitle = document.getElementById("modalTitle");
let modalLocation = document.getElementById("modalLocation");
let modalDescription = document.getElementById("modalDescription");
let modalTime = document.getElementById("modalTime");
let modalAttractions = document.getElementById("modalAttractions");
let modalBudget = document.getElementById("modalBudget");
let bookBtns = document.querySelectorAll(".bookBtn");
let bookingModal = document.querySelector(".booking_modal");
let startDate = document.getElementById("startDate");
let endDate = document.getElementById("endDate");
let bookingForm = document.getElementById("bookingForm");
let confirmationModal = document.getElementById("confirmationModal");
let confirmName = document.getElementById("confirmName");
let confirmEmail = document.getElementById("confirmEmail");
let confirmPhone = document.getElementById("confirmPhone");
let confirmDestination = document.getElementById("confirmDestination");
let confirmStart = document.getElementById("confirmStart");
let confirmEnd = document.getElementById("confirmEnd");
let confirmTravelers = document.getElementById("confirmTravelers");
let doneBtn = document.getElementById("doneBtn");

let selectedDestination = "";
let destinationsInfo = {
    Manali:{
        time: "October to June",
        attractions: "Solang Valley, Rohtang Pass, Hadimba Temple",
        budget: "₹6,000 - ₹10,000"
    },
    Kerala:{
        time: "September to March",
        attractions: "Munnar, Alleppey, Wayanad",
        budget: "₹8,000 - ₹14,000"
    },
    Kashmir:{
        time: "March to October",
        attractions: "Gulmarg, Dal Lake, Pahalgam",
        budget: "₹8,000 - ₹14,000"
    },
    Greece:{
        time: "April to October",
        attractions: "Oia Village, Fira, Red Beach",
        budget: "₹10,000 - ₹20,000"
    },
    France:{
        time: "April to June, September to October",
        attractions: "Eiffel Tower, Louvre Museum, Notre-Dame",
        budget: "₹15,000 - ₹35,000"
    },
    Switzerland:{
        time: "June to September",
        attractions: "Interlaken, Lucerne, Zermatt",
        budget: "₹15,000 - ₹45,000"
    }
}

searchInput.addEventListener("keydown",function(event){
    if(event.key === "Enter"){ 
        searchBtn.click();
    }
});
searchBtn.addEventListener("click", function(){
    let searchValue = searchInput.value.toLowerCase().trim();
    let found = false;
        places.forEach(function(place){
            let destinationName = place.querySelector("h2").textContent.toLowerCase();
            if(destinationName.includes(searchValue)){
                place.style.display = "block";
                found = true;
            }else{
                place.style.display = "none";
            }
        });
            if( found === true){
                noResult.style.display = "none";
            }else{
                noResult.style.display = "block";
            }
});
clearBtn.addEventListener("click", function(){
    places.forEach(function(place){
        place.style.display = "block";
    });
    noResult.style.display = "none";
    searchInput.value = "";
});
viewBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
        let card = btn.closest(".place-card");
        let name = card.querySelector("h2").textContent;
        let image = card.querySelector("img").src;
        let description = card.querySelector("p").textContent;
        let location = card.querySelector("h4").textContent;
        let info = destinationsInfo[name];

        modalTitle.textContent = name;
        modalImage.src = image;
        modalDescription.textContent = description;
        modalLocation.textContent = location;
        modalTime.textContent = info.time;
        modalAttractions.textContent = info.attractions;
        modalBudget.textContent = info.budget;

        modal.style.display = "flex";
    });
});
bookBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
            let packageCard = btn.closest(".package_card");
            selectedDestination = packageCard.querySelector("h3").textContent;
        bookingModal.style.display = "flex";
    });
});
startDate.addEventListener("change", function(){
    endDate.min = startDate.value;
});
closeBtn.forEach(function(btn){
    btn.addEventListener("click", function(){
        modal.style.display = "none";
        bookingModal.style.display = "none";
    });
});
bookingForm.addEventListener("submit", function(e){
    e.preventDefault();
    let userName = document.querySelector('input[placeholder="Full Name"]').value;
    let userEmail = document.querySelector('input[placeholder="Email Address"]').value;
    let userPhone = document.querySelector('input[placeholder="Phone Number"]').value;
    let start = startDate.value;
    let end = endDate.value;
    let travelers = document.querySelector('input[placeholder="Number of Travelers"]').value; 
    
    confirmName.textContent = userName;
    confirmEmail.textContent = userEmail;
    confirmPhone.textContent = userPhone;
    confirmDestination.textContent = selectedDestination;
    confirmStart.textContent = start;
    confirmEnd.textContent = end;
    confirmTravelers.textContent = travelers;
    bookingModal.style.display = "none";
    confirmationModal.style.display = "flex";
});
doneBtn.addEventListener("click", function(){
    confirmationModal.style.display = "none";
    bookingForm.reset();
});