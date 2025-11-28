let dataPasien = [];      
let currentIndex = null;  

function addPasien() {
    let id = document.getElementById("idPasien").value;
    let nama = document.getElementById("namaPasien").value;
    let umur = document.getElementById("umurPasien").value;
    let alamat = document.getElementById("alamatPasien").value;
    let diagnosa = document.getElementById("diagnosaPasien").value;

    dataPasien.push({
        id: id,
        nama: nama,
        umur: umur,
        alamat: alamat,
        diagnosa: diagnosa
    });

    tampilkanData();
    resetForm();
}

function tampilkanData() {
    let tabel = document.getElementById("tabelPasien");
    tabel.innerHTML = "";

    dataPasien.forEach((p, index) => {
        tabel.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td>${p.nama}</td>
                <td>${p.umur}</td>
                <td>${p.alamat}</td>
                <td>${p.diagnosa}</td>
                <td>
                    <button onclick="editPasien(${index})">Edit</button>
                    <button class="close" onclick="hapusPasien(${index})">Hapus</button>
                </td>
            </tr>
        `;
    });
}

function resetForm() {
    document.getElementById("idPasien").value = "";
    document.getElementById("namaPasien").value = "";
    document.getElementById("umurPasien").value = "";
    document.getElementById("alamatPasien").value = "";
    document.getElementById("diagnosaPasien").value = "";
}

function editPasien(index) {
    currentIndex = index;

    document.getElementById("editNama").value = dataPasien[index].nama;
    document.getElementById("editUmur").value = dataPasien[index].umur;
    document.getElementById("editAlamat").value = dataPasien[index].alamat;
    document.getElementById("editDiagnosa").value = dataPasien[index].diagnosa;

    document.getElementById("editModal").style.display = "block";
}

function saveEdit() {
    dataPasien[currentIndex].nama = document.getElementById("editNama").value;
    dataPasien[currentIndex].umur = document.getElementById("editUmur").value;
    dataPasien[currentIndex].alamat = document.getElementById("editAlamat").value;
    dataPasien[currentIndex].diagnosa = document.getElementById("editDiagnosa").value;

    tampilkanData();
    closeModal();
}

function closeModal() {
    document.getElementById("editModal").style.display = "none";
}

function hapusPasien(index) {
    dataPasien.splice(index, 1);
    tampilkanData();
}
