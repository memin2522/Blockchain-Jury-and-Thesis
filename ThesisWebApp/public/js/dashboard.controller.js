
const assignedDiv = document.getElementById("thesisAssigned");
const pendingDiv = document.getElementById("thesisPending");
const juriesDiv = document.getElementById("juriesAvailable");

async function loadDashboard() {

    const thesisResponse = await fetch("/thesis");
    const juriesResponse = await fetch("/jury");

    const theses = await thesisResponse.json();
    const juries = await juriesResponse.json();

    assignedDiv.innerHTML = "";
    pendingDiv.innerHTML = "";
    juriesDiv.innerHTML = "";

    const juryMap = {};
    juries.forEach(j => {
        juryMap[j.id] = j.name;
    });

    theses.forEach(thesis => {

        const card = document.createElement("div");
        card.className = "card";

        const juryNames = thesis.juries.map(j => juryMap[j] || `Jury ${j}`);

        card.innerHTML = `
            <strong>${thesis.thesisName}</strong>
            <p>Juries: ${juryNames.join(", ") || "None"}</p>
        `;

        if (thesis.juries.length > 0) {
            assignedDiv.appendChild(card);
        } else {
            pendingDiv.appendChild(card);
        }

    });

    juries.forEach(jury => {

        if (jury.asignedThesis.length < 3) {

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <strong>${jury.name}</strong>
                <p>Assigned thesis: ${jury.asignedThesis.length}</p>
            `;

            juriesDiv.appendChild(card);
        }

    });

}

loadDashboard();