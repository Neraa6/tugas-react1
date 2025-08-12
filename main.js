import { combineData } from './utils.js';

const form = document.getElementById('dataForm');
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const dataList = document.getElementById('dataList');

let allData = [];
let editIndex = null;

form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = nameInput.value.trim();
  const age = ageInput.value.trim();

  if (!name || !age) return;

  if (editIndex !== null) {
    // Mode edit
    allData[editIndex] = combineData(name, age);
    editIndex = null;
    form.querySelector('button').textContent = 'Tambah';
    form.querySelector('button').className = 'add';
  } else {
    // Mode tambah
    allData.push(combineData(name, age));
  }

  renderData();
  nameInput.value = '';
  ageInput.value = '';
});

function renderData() {
  dataList.innerHTML = '';
  allData.forEach((data, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <span>Nama: ${data.name} | Umur: ${data.age}</span>
      <div class="actions">
        <button class="edit">Edit</button>
        <button class="delete">Hapus</button>
      </div>
    `;

    // Event edit
    card.querySelector('.edit').addEventListener('click', () => {
      nameInput.value = data.name;
      ageInput.value = data.age;
      editIndex = index;
      form.querySelector('button').textContent = 'Update';
      form.querySelector('button').className = 'edit';
    });

    // Event hapus
    card.querySelector('.delete').addEventListener('click', () => {
      allData.splice(index, 1);
      renderData();
    });

    dataList.appendChild(card);
  });
}
