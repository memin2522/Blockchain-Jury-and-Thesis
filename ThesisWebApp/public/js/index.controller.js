const juryButton = document.getElementById("juryBtn");
const thesisButton = document.getElementById("thesisBtn");
const dashboardBtn = document.getElementById("dashboardBtn");

juryButton.addEventListener('click', ()=>{
    window.location.href = "juries.html"
})

thesisButton.addEventListener('click', ()=>{
    window.location.href = "thesis.html"
})

dashboardBtn.addEventListener('click', ()=>{
    window.location.href = "dashboard.html"
})