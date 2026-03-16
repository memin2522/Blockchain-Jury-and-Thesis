const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const registerBtn = document.getElementById("registerBtn");
const feedback = document.getElementById("result");

registerBtn.addEventListener('click', async (event)=>{
    event.preventDefault();
    const juryData = {
        name: nameInput.value,
        email: emailInput.value
    };

    try {
        const response = await fetch('/jury', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(juryData)
        });
        const message = await response.text();
        successFeedback();
        console.log(message)

    } catch (error) {
        console.error('Error:', error);
        feedback.textContent = "Error registering jury";
    }
})

function successFeedback(){
    feedback.innerHTML = "Jury Succesfully Created<br>Returning to main page....";
    setTimeout(()=>{
        window.location.href = "index.html"
    }, 3000)
}