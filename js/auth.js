/* 
  JProduction Auth Logic
  Handles client sessions and gallery access control
*/

const auth = {
    // Simulated login
    login: (username, password) => {
        const users = JSON.parse(localStorage.getItem('jproduction_users')) || [];
        const user = users.find(u => (u.email === username || u.id === username) && u.password === password);

        if (user) {
            // Check if user is active
            if (user.status === 'disabled') {
                return { success: false, message: 'Account disabled. Contact administrator.' };
            }

            // Set session
            localStorage.setItem('jproduction_session', JSON.stringify({
                userId: user.id,
                albumId: user.albumId,
                name: user.name,
                loginTime: new Date().toISOString()
            }));
            return { success: true, albumId: user.albumId };
        }
        return { success: false, message: 'Invalid credentials.' };
    },

    logout: () => {
        localStorage.removeItem('jproduction_session');
        window.location.href = 'login.html';
    },

    getSession: () => {
        return JSON.parse(localStorage.getItem('jproduction_session'));
    },

    checkAccess: (albumId) => {
        const session = auth.getSession();
        if (!session) return false;

        // Admin has access to all, but for client check matching ID
        return session.albumId === albumId;
    }
};

// Login Form Handling
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;
        const errorDiv = document.getElementById('loginError');

        const result = auth.login(user, pass);
        if (result.success) {
            // Check if there was a redirect URL
            const urlParams = new URLSearchParams(window.location.search);
            const redirectAlbum = urlParams.get('gallery');

            if (redirectAlbum && redirectAlbum === result.albumId) {
                window.location.href = `gallery.html?id=${redirectAlbum}`;
            } else if (result.albumId) {
                window.location.href = `gallery.html?id=${result.albumId}`;
            } else {
                window.location.href = 'index.html';
            }
        } else {
            errorDiv.textContent = result.message;
            errorDiv.style.display = 'block';
        }
    });
}
