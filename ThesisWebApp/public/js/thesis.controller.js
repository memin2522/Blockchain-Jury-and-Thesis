const nameInput = document.getElementById("nameInput");
const codeInput = document.getElementById("codeInput");
const docInput = document.getElementById("docInput");
const registerBtn = document.getElementById("registerBtn");
const feedback = document.getElementById("result");

registerBtn.addEventListener('click', async (event)=>{
    event.preventDefault();

    const formData = new FormData();

    formData.append("name", nameInput.value);
    formData.append("code", codeInput.value);
    formData.append("document", docInput.files[0]);

    try {

        const response = await fetch("/thesis", {
            method: "POST",
            body: formData
        });

        const text = await response.text();
        console.log(text);
        successFeedback();
    } catch (error) {
        console.error(error);
    }
})

function successFeedback(){
    feedback.innerHTML = "Thesis Succesfully Updated<br>Returning to main page....";
    setTimeout(()=>{
        window.location.href = "index.html"
    }, 3000)
}
