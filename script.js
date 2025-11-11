// ===== State Management =====
let currentUser = null;
let memes = [];
let activityTimer = null;
let currentMemeType = 'url';
let uploadedImageData = null;
const INACTIVITY_TIMEOUT = 10 * 60 * 1000; // 10 minutes

// ===== Daily Memes Data =====
const dailyMemes = [
    {
        image: "https://i.imgflip.com/7p4oj8.jpg",
        quote: "The only constant in life is change, yet we spend most of our time resisting it."
    },
    {
        image: "https://i.imgflip.com/30b1gx.jpg",
        quote: "Success is not final, failure is not fatal: it is the courage to continue that counts."
    },
    {
        image: "https://i.imgflip.com/1bij.jpg",
        quote: "Sometimes the most productive thing you can do is rest and let your mind wander."
    },
    {
        image: "https://i.imgflip.com/9ehk.jpg",
        quote: "You don't have to be great to start, but you have to start to be great."
    },
    {
        image: "https://i.imgflip.com/1ur9b0.jpg",
        quote: "The expert in anything was once a beginner who refused to give up."
    },
    {
        image: "https://i.imgflip.com/26am.jpg",
        quote: "In the middle of difficulty lies opportunity waiting to be discovered."
    },
    {
        image: "https://i.imgflip.com/261o3j.jpg",
        quote: "Your limitation—it's only your imagination. Break free from mental barriers."
    }
];

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    checkUserSession();
    initializeEventListeners();
    setCurrentDate();
    loadDailyMeme();
});

// ===== Local Storage Functions =====
function loadFromLocalStorage() {
    const storedMemes = localStorage.getItem('memes');
    const storedUser = localStorage.getItem('currentUser');
    const lastActivity = localStorage.getItem('lastActivity');
    const theme = localStorage.getItem('theme') || 'dark';
    
    if (storedMemes) {
        memes = JSON.parse(storedMemes);
    }
    
    if (storedUser && lastActivity) {
        const timeSinceLastActivity = Date.now() - parseInt(lastActivity);
        if (timeSinceLastActivity < INACTIVITY_TIMEOUT) {
            currentUser = storedUser;
        } else {
            localStorage.removeItem('currentUser');
            localStorage.removeItem('lastActivity');
        }
    }
    
    // Set theme
    document.body.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
}

function saveToLocalStorage() {
    localStorage.setItem('memes', JSON.stringify(memes));
}

function updateActivity() {
    if (currentUser) {
        localStorage.setItem('lastActivity', Date.now().toString());
        resetInactivityTimer();
    }
}

// ===== User Session Management =====
function checkUserSession() {
    if (currentUser) {
        showApp();
        startInactivityTimer();
    } else {
        showUsernameModal();
    }
}

function showUsernameModal() {
    document.getElementById('usernameModal').style.display = 'flex';
    document.getElementById('app').style.display = 'none';
}

function showApp() {
    document.getElementById('usernameModal').style.display = 'none';
    document.getElementById('app').style.display = 'block';
    document.getElementById('currentUsername').textContent = currentUser;
    renderMemes();
}

function login(username) {
    const errorDiv = document.getElementById('usernameError');
    
    if (!username || username.trim() === '') {
        showError(errorDiv, 'Please enter a username to continue! 🎮');
        return;
    }
    currentUser = username.trim();
    localStorage.setItem('currentUser', currentUser);
    updateActivity();
    showApp();
    startInactivityTimer();
}

function showError(element, message) {
    element.textContent = message;
    element.classList.add('show');
    setTimeout(() => {
        element.classList.remove('show');
    }, 3000);
}

function hideError(element) {
    element.classList.remove('show');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    localStorage.removeItem('lastActivity');
    clearTimeout(activityTimer);
    showUsernameModal();
}

function startInactivityTimer() {
    resetInactivityTimer();
}

function resetInactivityTimer() {
    clearTimeout(activityTimer);
    activityTimer = setTimeout(() => {
        showLogoutModal();
    }, INACTIVITY_TIMEOUT);
}

function showLogoutModal() {
    const modal = document.getElementById('logoutModal');
    modal.style.display = 'flex';
    
    // Add event listener for OK button
    document.getElementById('logoutOkBtn').onclick = () => {
        modal.style.display = 'none';
        logout();
    };
}

// ===== Event Listeners =====
function initializeEventListeners() {
    // Username entry
    document.getElementById('enterBtn').addEventListener('click', () => {
        const username = document.getElementById('usernameInput').value;
        login(username);
    });
    
    document.getElementById('usernameInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const username = document.getElementById('usernameInput').value;
            login(username);
        }
    });
    
    // Logout
    document.getElementById('logoutBtn').addEventListener('click', logout);
    
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Post meme
    document.getElementById('postMemeBtn').addEventListener('click', postMeme);
    
    // Search
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    
    // Meme type tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const type = e.currentTarget.getAttribute('data-type');
            switchMemeType(type);
        });
    });
    
    // File upload
    document.getElementById('memeFile').addEventListener('change', handleFileUpload);
    
    // Track activity
    document.addEventListener('mousemove', updateActivity);
    document.addEventListener('keypress', updateActivity);
    document.addEventListener('click', updateActivity);
}

// ===== Theme Functions =====
function toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// ===== Date Functions =====
function setCurrentDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = new Date().toLocaleDateString('en-US', options);
    document.getElementById('currentDate').textContent = dateStr;
}

// ===== Daily Meme Functions =====
function loadDailyMeme() {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    const memeIndex = dayOfYear % dailyMemes.length;
    const dailyMeme = dailyMemes[memeIndex];
    
    document.getElementById('dailyQuote').textContent = dailyMeme.quote;
}

// ===== Meme Type Switching =====
function switchMemeType(type) {
    currentMemeType = type;
    
    // Update tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-type') === type) {
            btn.classList.add('active');
        }
    });
    
    // Update input sections
    document.querySelectorAll('.input-section').forEach(section => {
        section.classList.remove('active');
    });
    
    if (type === 'url') {
        document.getElementById('urlInput').classList.add('active');
    } else if (type === 'upload') {
        document.getElementById('uploadInput').classList.add('active');
    } else if (type === 'text') {
        document.getElementById('textInput').classList.add('active');
    }
}

// ===== File Upload Handler =====
function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
        const errorDiv = document.getElementById('postError');
        showError(errorDiv, 'Please upload an image file! 🖼️');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(event) {
        uploadedImageData = event.target.result;
        
        // Show preview
        const preview = document.getElementById('filePreview');
        preview.innerHTML = `
            <img src="${uploadedImageData}" alt="Preview">
            <div class="file-name">${file.name}</div>
        `;
    };
    reader.readAsDataURL(file);
}

// ===== Meme Functions =====
function postMeme() {
    const title = document.getElementById('memeTitle').value.trim();
    const errorDiv = document.getElementById('postError');
    
    if (!title) {
        showError(errorDiv, 'Please enter a meme title! 📝');
        return;
    }
    
    let memeData = {
        id: Date.now().toString(),
        title: title,
        author: currentUser,
        timestamp: Date.now(),
        type: currentMemeType,
        reactions: {
            '👍': [],
            '❤️': [],
            '😂': [],
            '🔥': [],
            '🚀': []
        },
        comments: []
    };
    
    // Handle different meme types
    if (currentMemeType === 'url') {
        const url = document.getElementById('memeUrl').value.trim();
        if (!url) {
            showError(errorDiv, 'Please enter an image URL! 🔗');
            return;
        }
        if (!isValidUrl(url)) {
            showError(errorDiv, 'Please enter a valid image URL! 🌐');
            return;
        }
        memeData.imageUrl = url;
    } else if (currentMemeType === 'upload') {
        if (!uploadedImageData) {
            showError(errorDiv, 'Please upload an image! 📤');
            return;
        }
        memeData.imageUrl = uploadedImageData;
    } else if (currentMemeType === 'text') {
        const text = document.getElementById('memeText').value.trim();
        if (!text) {
            showError(errorDiv, 'Cannot post an empty meme! Please enter some text! ✍️');
            return;
        }
        memeData.textContent = text;
    }
    
    memes.unshift(memeData);
    saveToLocalStorage();
    
    // Clear inputs
    document.getElementById('memeTitle').value = '';
    document.getElementById('memeUrl').value = '';
    document.getElementById('memeText').value = '';
    document.getElementById('filePreview').innerHTML = '';
    uploadedImageData = null;
    if (document.getElementById('memeFile')) {
        document.getElementById('memeFile').value = '';
    }
    
    hideError(errorDiv);
    renderMemes();
    updateActivity();
}

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

function deleteMeme(memeId) {
    if (confirm('Are you sure you want to delete this meme?')) {
        memes = memes.filter(m => m.id !== memeId);
        saveToLocalStorage();
        renderMemes();
        updateActivity();
    }
}

function editMeme(memeId) {
    const meme = memes.find(m => m.id === memeId);
    if (!meme) return;
    
    const newTitle = prompt('Edit meme title:', meme.title);
    if (newTitle && newTitle.trim() !== '') {
        meme.title = newTitle.trim();
        saveToLocalStorage();
        renderMemes();
        updateActivity();
    }
}

// ===== Reaction Functions =====
function toggleReaction(memeId, emoji) {
    const meme = memes.find(m => m.id === memeId);
    if (!meme) return;
    
    const reactionList = meme.reactions[emoji];
    const userIndex = reactionList.indexOf(currentUser);
    
    if (userIndex > -1) {
        reactionList.splice(userIndex, 1);
    } else {
        reactionList.push(currentUser);
    }
    
    saveToLocalStorage();
    renderMemes();
    updateActivity();
}

// ===== Comment Functions =====
function addComment(memeId) {
    const input = document.getElementById(`comment-input-${memeId}`);
    const commentText = input.value.trim();
    
    if (!commentText) {
        input.placeholder = 'Please enter a comment! 💬';
        input.style.borderColor = 'var(--danger)';
        setTimeout(() => {
            input.placeholder = 'Add a comment...';
            input.style.borderColor = '';
        }, 2000);
        return;
    }
    
    const meme = memes.find(m => m.id === memeId);
    if (!meme) return;
    
    const comment = {
        id: Date.now().toString(),
        author: currentUser,
        text: commentText,
        timestamp: Date.now()
    };
    
    meme.comments.push(comment);
    saveToLocalStorage();
    input.value = '';
    renderMemes();
    updateActivity();
}

// ===== Search Function =====
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    renderMemes(searchTerm);
}

// ===== Render Functions =====
function renderMemes(searchTerm = '') {
    const feedContainer = document.getElementById('memesFeed');
    const searchNoResults = document.getElementById('searchNoResults');
    const noMemes = document.getElementById('noMemes');
    const memeCount = document.getElementById('memeCount');
    
    // Hide all messages initially
    searchNoResults.style.display = 'none';
    noMemes.style.display = 'none';
    memeCount.style.display = 'none';
    
    let filteredMemes = memes;
    
    // If searching
    if (searchTerm) {
        filteredMemes = memes.filter(meme => {
            const titleMatch = meme.title.toLowerCase().includes(searchTerm);
            const authorMatch = meme.author.toLowerCase().includes(searchTerm);
            const commentMatch = meme.comments.some(c => 
                c.text.toLowerCase().includes(searchTerm) || 
                c.author.toLowerCase().includes(searchTerm)
            );
            return titleMatch || authorMatch || commentMatch;
        });
        
        // No results found for search
        if (filteredMemes.length === 0) {
            feedContainer.innerHTML = '';
            searchNoResults.style.display = 'block';
            return;
        }
    } else {
        // Not searching - check if there are any memes at all
        if (memes.length === 0) {
            feedContainer.innerHTML = '';
            noMemes.style.display = 'block';
            return;
        }
    }
    
    // Memes found - show count and render
    memeCount.style.display = 'block';
    const memePlural = filteredMemes.length === 1 ? 'meme' : 'memes';
    memeCount.textContent = `${filteredMemes.length} ${memePlural} for you to enjoy! 🎉`;
    
    feedContainer.innerHTML = filteredMemes.map(meme => createMemeCard(meme)).join('');
}

function createMemeCard(meme) {
    const isOwner = meme.author === currentUser;
    const reactions = Object.entries(meme.reactions);
    
    // Generate meme content based on type
    let memeContent = '';
    if (meme.type === 'text' || meme.textContent) {
        memeContent = `<div class="meme-text-content">${escapeHtml(meme.textContent)}</div>`;
    } else if (meme.imageUrl) {
        memeContent = `<img src="${escapeHtml(meme.imageUrl)}" alt="${escapeHtml(meme.title)}" class="meme-image" onerror="this.src='https://via.placeholder.com/400x300?text=Image+Not+Found'">`;
    }
    
    return `
        <div class="meme-card">
            <div class="meme-header">
                <div class="meme-author">
                    <i class="fas fa-user-circle"></i>
                    <strong>${escapeHtml(meme.author)}</strong>
                </div>
                ${isOwner ? `
                    <div class="meme-actions">
                        <button class="btn-icon btn-edit" onclick="editMeme('${meme.id}')" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn-icon btn-delete" onclick="deleteMeme('${meme.id}')" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                ` : ''}
            </div>
            <div class="meme-title">${escapeHtml(meme.title)}</div>
            ${memeContent}
            <div class="meme-footer">
                <div class="reactions">
                    ${reactions.map(([emoji, users]) => `
                        <button class="reaction-btn ${users.includes(currentUser) ? 'active' : ''}" 
                                onclick="toggleReaction('${meme.id}', '${emoji}')">
                            ${emoji} ${users.length > 0 ? users.length : ''}
                        </button>
                    `).join('')}
                </div>
                <div class="comments-section">
                    ${meme.comments.length > 0 ? `
                        <div class="comments-list">
                            ${meme.comments.map(comment => `
                                <div class="comment">
                                    <div class="comment-author">
                                        <i class="fas fa-user"></i> ${escapeHtml(comment.author)}
                                    </div>
                                    <div class="comment-text">${escapeHtml(comment.text)}</div>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    <div class="comment-input-container">
                        <input type="text" 
                               id="comment-input-${meme.id}" 
                               class="comment-input" 
                               placeholder="Add a comment..."
                               onkeypress="if(event.key==='Enter') addComment('${meme.id}')">
                        <button class="btn-comment" onclick="addComment('${meme.id}')">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== Make functions global for onclick handlers =====
window.deleteMeme = deleteMeme;
window.editMeme = editMeme;
window.toggleReaction = toggleReaction;
window.addComment = addComment;
