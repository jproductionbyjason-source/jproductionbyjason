/* 
  JProduction Admin Logic
  Handles localStorage based album persistence, QR generation, and gallery links
*/

document.addEventListener('DOMContentLoaded', () => {
    loadAlbums();
    loadUsers();
    initDropZone();

    document.getElementById('albumForm').addEventListener('submit', handleAlbumCreation);
    document.getElementById('userForm').addEventListener('submit', handleUserCreation);
});

function loadAlbums() {
    const albums = JSON.parse(localStorage.getItem('jproduction_albums')) || [];
    const albumList = document.getElementById('albumList');
    const albumSelect = document.getElementById('linkAlbum');

    if (albums.length === 0) {
        albumList.innerHTML = '<p style="color: #666;">No galleries created yet.</p>';
        albumSelect.innerHTML = '<option value="" disabled selected>No Albums Available</option>';
        return;
    }

    albumList.innerHTML = albums.map((album, index) => `
        <div class="album-item">
            <div>
                <strong>${album.title}</strong><br>
                <span style="font-size: 0.8rem; color: #888;">${album.category}</span>
            </div>
            <div style="display: flex; gap: 10px;">
                <button onclick="generateQR('${album.id}')" class="btn-outline" style="padding: 5px 10px; font-size: 0.7rem;">QR Code</button>
                <button onclick="deleteAlbum(${index})" class="btn-outline" style="padding: 5px 10px; font-size: 0.7rem; border-color: #ff4444; color: #ff4444;">Delete</button>
            </div>
        </div>
    `).join('');

    // Update Dropdown
    albumSelect.innerHTML = '<option value="" disabled selected>Select Album to Link</option>' +
        albums.map(a => `<option value="${a.id}">${a.title}</option>`).join('');
}

function handleAlbumCreation(e) {
    e.preventDefault();

    let title = document.getElementById('albumTitle').value;
    const suffix = " — Cinematic Wedding by JProduction";
    if (!title.includes(suffix)) {
        title = title + suffix;
    }

    const category = document.getElementById('albumCategory').value;
    const download = document.getElementById('allowDownload').checked;
    const id = 'gal_' + Math.random().toString(36).substr(2, 9);

    const newAlbum = {
        id,
        title,
        category,
        allowDownload: download,
        createdAt: new Date().toISOString(),
        images: []
    };

    const albums = JSON.parse(localStorage.getItem('jproduction_albums')) || [];
    albums.push(newAlbum);
    localStorage.setItem('jproduction_albums', JSON.stringify(albums));

    // Reset Form
    e.target.reset();
    loadAlbums();
    alert('Gallery Created!');
}

function deleteAlbum(index) {
    if (confirm('Are you sure you want to delete this gallery?')) {
        const albums = JSON.parse(localStorage.getItem('jproduction_albums')) || [];
        albums.splice(index, 1);
        localStorage.setItem('jproduction_albums', JSON.stringify(albums));
        loadAlbums();
    }
}

function loadUsers() {
    const users = JSON.parse(localStorage.getItem('jproduction_users')) || [];
    const tableBody = document.getElementById('userTableBody');
    const albums = JSON.parse(localStorage.getItem('jproduction_albums')) || [];

    tableBody.innerHTML = users.length === 0 ? '<tr><td colspan="4" style="padding: 20px; text-align: center;">No clients yet.</td></tr>' :
        users.map((user, index) => {
            const albumName = albums.find(a => a.id === user.albumId)?.title || 'No Album';
            return `
            <tr style="border-bottom: 1px solid #222;">
                <td style="padding: 10px;">${user.name}<br><small>${user.email}</small></td>
                <td style="padding: 10px;">${albumName}</td>
                <td style="padding: 10px;"><span class="badge ${user.status === 'active' ? 'badge-gold' : ''}" style="background: ${user.status === 'active' ? '#d4af37' : '#444'}">${user.status}</span></td>
                <td style="padding: 10px;">
                    <button onclick="toggleUserStatus(${index})" class="btn-outline" style="padding: 2px 5px; font-size: 0.6rem;">${user.status === 'active' ? 'Disable' : 'Enable'}</button>
                    <button onclick="deleteUser(${index})" class="btn-outline" style="padding: 2px 5px; font-size: 0.6rem; border-color: #f44;">Del</button>
                    <button onclick="alert('Pass: ${user.password}')" class="btn-outline" style="padding: 2px 5px; font-size: 0.6rem;">Creds</button>
                </td>
            </tr>
        `;
        }).join('');
}

function genPass() {
    const pass = Math.random().toString(36).slice(-8);
    document.getElementById('clientPass').value = pass;
}

function handleUserCreation(e) {
    e.preventDefault();
    const name = document.getElementById('clientName').value;
    const email = document.getElementById('clientEmail').value;
    const albumId = document.getElementById('linkAlbum').value;
    const password = document.getElementById('clientPass').value || '123456';

    const newUser = {
        id: 'u_' + Math.random().toString(36).substr(2, 5),
        name,
        email,
        password,
        albumId,
        status: 'active'
    };

    const users = JSON.parse(localStorage.getItem('jproduction_users')) || [];
    users.push(newUser);
    localStorage.setItem('jproduction_users', JSON.stringify(users));

    e.target.reset();
    loadUsers();
    alert('Client Account Created!');
}

function toggleUserStatus(index) {
    const users = JSON.parse(localStorage.getItem('jproduction_users')) || [];
    users[index].status = users[index].status === 'active' ? 'disabled' : 'active';
    localStorage.setItem('jproduction_users', JSON.stringify(users));
    loadUsers();
}

function deleteUser(index) {
    if (confirm('Delete this client?')) {
        const users = JSON.parse(localStorage.getItem('jproduction_users')) || [];
        users.splice(index, 1);
        localStorage.setItem('jproduction_users', JSON.stringify(users));
        loadUsers();
    }
}

function generateQR(albumId) {
    const modal = document.getElementById('qrModal');
    const qrContainer = document.getElementById('qrcode');
    qrContainer.innerHTML = ''; // Clear previous

    // Generate gallery link (relative to root)
    const galleryUrl = `${window.location.origin}/gallery.html?id=${albumId}`;

    new QRCode(qrContainer, {
        text: galleryUrl,
        width: 256,
        height: 256,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    modal.style.display = 'block';
}

function closeQR() {
    document.getElementById('qrModal').style.display = 'none';
}

function initDropZone() {
    const dz = document.getElementById('dropZone');

    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dz.addEventListener(eventName, e => {
            e.preventDefault();
            e.stopPropagation();
        }, false);
    });

    dz.addEventListener('drop', () => {
        dz.style.background = 'rgba(212, 175, 55, 0.1)';
        alert('Files accepted! (Simulated Upload)');
    });
}
