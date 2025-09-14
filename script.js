// Ambil elemen
const modal = document.getElementById("modalForm");
const btnOpenAdd = document.getElementById("btnOpenAdd");
const btnClose = document.getElementById("btnClose");
const modalTitle = document.getElementById("modalTitle");
const userForm = document.getElementById("userForm");

let editMode = false;

// Open modal tambah
btnOpenAdd.onclick = () => {
  modal.style.display = "block";
  modalTitle.innerText = "Tambah Pengguna";
  editMode = false;
  userForm.reset();
};

// Close modal
btnClose.onclick = () => {
  modal.style.display = "none";
};

// Close klik di luar modal
window.onclick = (event) => {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

// Fungsi open edit
function openEdit(username, password, nama, level) {
  modal.style.display = "block";
  modalTitle.innerText = "Edit Pengguna";
  editMode = true;
  
  document.getElementById("username").value = username;
  document.getElementById("password").value = password;
  document.getElementById("nama").value = nama;
  document.getElementById("level").value = level;
}

// Submit form
userForm.onsubmit = (e) => {
  e.preventDefault();
  if (editMode) {
    alert("Data berhasil diupdate (simulasi)");
  } else {
    alert("Data berhasil ditambahkan (simulasi)");
  }
  modal.style.display = "none";
};
