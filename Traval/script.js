let searchInput = document.getElementById("searchInput");
let searchBtn = document.getElementById("searchBtn");
let places = document.querySelectorAll(".place-card");
let noResult = document.getElementById("noResult");
let clearBtn = document.getElementById("clearBtn");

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
    searchInput.value = "";
});
clearBtn.addEventListener("click", function(){
    places.forEach(function(place){
        place.style.display = "block";
    });
    noResult.style.display = "none";
});