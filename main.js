let names = [];
function addName() {
    const nameToAdd = document.getElementById("nameInput").value.trim();
    if (nameToAdd != "") {
        names.push(nameToAdd);
        document.getElementById("nameInput").value = " ";
    }
}

function selectRandomName() {
    if (names.length == 0)
        document.getElementById("selectedName").innerText = " Please add your chosen name list to the text bar!!!";
    else {
        const randomIndex = Math.floor(Math.random() * names.length);
        document.getElementById("selectedName").innerText = names[randomIndex];
    }
}
