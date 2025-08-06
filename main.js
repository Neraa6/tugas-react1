import { greetUser, addUser, User, Admin } from "./utils.js";

const users = [];

document.getElementById("submitBtn").addEventListener("click", async () => {
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const role = document.getElementById("role").value;
    const output = document.getElementById("output");

    try {
        let greeting = greetUser(name);
        let addResult = await addUser(name);

        const userObj = new User(name, age);
        const adminObj = new Admin(name, age, role);

        users.push({ name, age, role });

        output.innerHTML = `
      <p>${greeting}</p>
      <p>${addResult}</p>
      <p>${adminObj.info()}</p>
      <hr>
      <h4>Daftar Semua User:</h4>
      ${users
                .map((u, i) => {

                    const { name, age, role } = u;
                    return `<p>${i + 1}. ${name} - ${age} tahun - Role: ${role}</p>`;
                })
                .join("")}
    `;
    } catch (err) {
        output.innerHTML = `<p style="color:red;">${err}</p>`;
    }
});
