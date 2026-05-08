const API = "https://69f89879f7044aa0103e1d1f.mockapi.io/api/users";

const list = document.querySelector(".list");
const addBtn = document.querySelector(".add");
const nameInput = document.querySelector(".name");
const numberInput = document.querySelector(".number");


async function getUsers() {
    const res = await fetch(API);
    const data = await res.json();

    list.innerHTML = "";

    data.forEach(user => {
        list.innerHTML += `
        <div class="card">
            <div>
                <h2>${user.name}</h2>
                <p>${user.number}</p>
            </div>

            <div class="buttons">
                <button onclick="editUser('${user.id}')">✏️</button>
                <button onclick="deleteUser('${user.id}')">🗑️</button>
            </div>
        </div>
        `;
    });
}

getUsers();



addBtn.addEventListener("click", async () => {
    if (nameInput.value === "" || numberInput.value === "") {
        alert("Заполните поля");
        return;
    }

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: nameInput.value,
            number: numberInput.value
        })
    });

    nameInput.value = "";
    numberInput.value = "";

    getUsers();
});



async function deleteUser(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    getUsers();
}



async function editUser(id) {

    const newName = prompt("Введите новое имя");
    const newNumber = prompt("Введите новый номер");

    if (!newName || !newNumber) return;

    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: newName,
            number: newNumber
        })
    });

    getUsers();
}