// Skill Swap Website JavaScript

// Global variables
let currentUser = null;
let users = [];
let acceptedRequests = [];
let notifications = [];
let currentChat = null;
let localStream = null;
let peerConnection = null;

// Sample data for demonstration
const sampleUsers = [
    {
        id: 1,
        name: "Alex Johnson",
        location: "New York, NY",
        about: "Full-stack developer with 5+ years of experience. Passionate about teaching and learning new technologies.",
        skills: [
            { name: "JavaScript", level: "Expert" },
            { name: "React", level: "Expert" },
            { name: "Node.js", level: "Hard" },
            { name: "Python", level: "Medium" }
        ],
        avatar: "https://via.placeholder.com/100/6366f1/ffffff?text=A"
    },
    {
        id: 2,
        name: "Sarah Chen",
        location: "San Francisco, CA",
        about: "AI/ML engineer specializing in computer vision and natural language processing. Love helping others learn AI concepts.",
        skills: [
            { name: "Python", level: "Expert" },
            { name: "TensorFlow", level: "Expert" },
            { name: "PyTorch", level: "Hard" },
            { name: "JavaScript", level: "Good" }
        ],
        avatar: "https://via.placeholder.com/100/8b5cf6/ffffff?text=S"
    },
    {
        id: 3,
        name: "Mike Rodriguez",
        location: "Austin, TX",
        about: "SAT tutor with 8 years of experience. Helped 200+ students improve their scores by 200+ points.",
        skills: [
            { name: "SAT Math", level: "Expert" },
            { name: "SAT Reading", level: "Expert" },
            { name: "SAT Writing", level: "Hard" },
            { name: "Mathematics", level: "Expert" }
        ],
        avatar: "https://via.placeholder.com/100/06b6d4/ffffff?text=M"
    },
    {
        id: 4,
        name: "Emily Watson",
        location: "Seattle, WA",
        about: "UI/UX designer with a focus on user-centered design. Experienced in Figma, Sketch, and Adobe Creative Suite.",
        skills: [
            { name: "UI/UX Design", level: "Expert" },
            { name: "Figma", level: "Expert" },
            { name: "Sketch", level: "Hard" },
            { name: "Adobe Creative Suite", level: "Hard" }
        ],
        avatar: "https://via.placeholder.com/100/10b981/ffffff?text=E"
    },
    {
        id: 5,
        name: "David Kim",
        location: "Los Angeles, CA",
        about: "Digital marketing specialist with expertise in SEO, SEM, and social media marketing. Results-driven approach.",
        skills: [
            { name: "Digital Marketing", level: "Expert" },
            { name: "SEO", level: "Expert" },
            { name: "Google Ads", level: "Hard" },
            { name: "Social Media Marketing", level: "Hard" }
        ],
        avatar: "https://via.placeholder.com/100/f59e0b/ffffff?text=D"
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadSampleData();
});

// Initialize the application
function initializeApp() {
    // Check if user is logged in
    const savedUser = localStorage.getItem('skillSwapUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
    
    // Hide welcome animation after 3 seconds
    setTimeout(() => {
        const welcomeAnimation = document.getElementById('welcomeAnimation');
        if (welcomeAnimation) {
            welcomeAnimation.style.animation = 'slideUp 1s ease-in-out forwards';
            setTimeout(() => {
                welcomeAnimation.style.display = 'none';
            }, 1000);
        }
    }, 3000);
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Hero buttons
    const signupBtn = document.getElementById('signupBtn');
    const viewBtn = document.getElementById('viewBtn');
    
    if (signupBtn) {
        signupBtn.addEventListener('click', () => openModal('authModal'));
    }
    
    if (viewBtn) {
        viewBtn.addEventListener('click', () => {
            document.getElementById('skills').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Login button in navbar
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => openModal('authModal'));
    }
    
    // Modal close buttons
    const closeButtons = document.querySelectorAll('.close');
    closeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Close modal when clicking outside
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Auth tabs
    const authTabs = document.querySelectorAll('.auth-tab');
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            switchAuthTab(targetTab);
        });
    });
    
    // Auth forms
    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Filter button
    const filterBtn = document.getElementById('filterBtn');
    if (filterBtn) {
        filterBtn.addEventListener('click', applyFilters);
    }
    
    // Profile actions
    const goBackBtn = document.getElementById('goBackBtn');
    const sendRequestBtn = document.getElementById('sendRequestBtn');
    
    if (goBackBtn) {
        goBackBtn.addEventListener('click', () => closeModal('profileModal'));
    }
    
    if (sendRequestBtn) {
        sendRequestBtn.addEventListener('click', () => openModal('confirmModal'));
    }
    
    // Confirmation modal
    const confirmYes = document.getElementById('confirmYes');
    const confirmNo = document.getElementById('confirmNo');
    
    if (confirmYes) {
        confirmYes.addEventListener('click', handleSendRequest);
    }
    
    if (confirmNo) {
        confirmNo.addEventListener('click', () => closeModal('confirmModal'));
    }
    
    // Profile edit form
    const profileEditForm = document.getElementById('profileEditForm');
    if (profileEditForm) {
        profileEditForm.addEventListener('submit', handleProfileUpdate);
    }
    
    // Chat functionality
    const sendMessageBtn = document.getElementById('sendMessageBtn');
    const messageInput = document.getElementById('messageInput');
    
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', sendMessage);
    }
    
    if (messageInput) {
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Video call controls
    const muteBtn = document.getElementById('muteBtn');
    const cameraBtn = document.getElementById('cameraBtn');
    const shareBtn = document.getElementById('shareBtn');
    const endCallBtn = document.getElementById('endCallBtn');
    
    if (muteBtn) muteBtn.addEventListener('click', toggleMute);
    if (cameraBtn) cameraBtn.addEventListener('click', toggleCamera);
    if (shareBtn) shareBtn.addEventListener('click', toggleScreenShare);
    if (endCallBtn) endCallBtn.addEventListener('click', endCall);
    
    // Call chat
    const sendCallMessageBtn = document.getElementById('sendCallMessageBtn');
    const callMessageInput = document.getElementById('callMessageInput');
    
    if (sendCallMessageBtn) {
        sendCallMessageBtn.addEventListener('click', sendCallMessage);
    }
    
    if (callMessageInput) {
        callMessageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendCallMessage();
            }
        });
    }
}

// Load sample data
function loadSampleData() {
    users = [...sampleUsers];
    renderUsersList(users);
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Switch between auth tabs
function switchAuthTab(targetTab) {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form');
    
    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.tab === targetTab) {
            tab.classList.add('active');
        }
    });
    
    forms.forEach(form => {
        form.classList.remove('active');
        if (form.id === targetTab + 'Form') {
            form.classList.add('active');
        }
    });
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const userData = {
        id: Date.now(),
        name: document.getElementById('signupName').value,
        email: document.getElementById('signupEmail').value,
        phone: document.getElementById('signupPhone').value,
        password: document.getElementById('signupPassword').value,
        skills: [],
        location: '',
        about: ''
    };
    
    // In a real app, you would send this to a server
    currentUser = userData;
    localStorage.setItem('skillSwapUser', JSON.stringify(userData));
    
    closeModal('authModal');
    updateUIForLoggedInUser();
    
    // Show success message
    showNotification('Account created successfully!', 'success');
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simple validation - in a real app, you would check against server
    if (email && password) {
        // For demo purposes, create a mock user
        currentUser = {
            id: Date.now(),
            name: email.split('@')[0],
            email: email,
            skills: [],
            location: '',
            about: ''
        };
        
        localStorage.setItem('skillSwapUser', JSON.stringify(currentUser));
        closeModal('authModal');
        updateUIForLoggedInUser();
        
        showNotification('Logged in successfully!', 'success');
    } else {
        showNotification('Please fill in all fields', 'error');
    }
}

// Update UI for logged in user
function updateUIForLoggedInUser() {
    if (currentUser) {
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.textContent = 'Dashboard';
            loginBtn.addEventListener('click', () => openModal('dashboardModal'));
        }
        
        // Update dashboard username
        const dashboardUserName = document.getElementById('dashboardUserName');
        if (dashboardUserName) {
            dashboardUserName.textContent = currentUser.name;
        }
        
        // Load user data in dashboard
        loadDashboardData();
    }
}

// Load dashboard data
function loadDashboardData() {
    if (!currentUser) return;
    
    // Load profile data
    const editName = document.getElementById('editName');
    const editBio = document.getElementById('editBio');
    const editLocation = document.getElementById('editLocation');
    
    if (editName) editName.value = currentUser.name || '';
    if (editBio) editBio.value = currentUser.about || '';
    if (editLocation) editLocation.value = currentUser.location || '';
    
    // Load accepted requests
    renderAcceptedRequests();
    
    // Load notifications
    updateNotificationCount();
}

// Handle profile update
function handleProfileUpdate(e) {
    e.preventDefault();
    
    if (!currentUser) return;
    
    currentUser.name = document.getElementById('editName').value;
    currentUser.about = document.getElementById('editBio').value;
    currentUser.location = document.getElementById('editLocation').value;
    
    localStorage.setItem('skillSwapUser', JSON.stringify(currentUser));
    
    showNotification('Profile updated successfully!', 'success');
}

// Render users list
function renderUsersList(usersToRender) {
    const usersList = document.getElementById('usersList');
    if (!usersList) return;
    
    usersList.innerHTML = '';
    
    usersToRender.forEach(user => {
        const userItem = document.createElement('div');
        userItem.className = 'user-item';
        
        const skillsHtml = user.skills.map(skill => 
            `<span class="skill-tag">${skill.name} (${skill.level})</span>`
        ).join('');
        
        userItem.innerHTML = `
            <div class="user-info">
                <h3>${user.name}</h3>
                <p>${user.location}</p>
                <div class="user-skills">
                    ${skillsHtml}
                </div>
            </div>
            <div class="user-actions">
                <button class="btn btn-primary" onclick="viewUserProfile(${user.id})">View</button>
                <button class="btn btn-secondary" onclick="markNotInterested(${user.id})">Not Interested</button>
            </div>
        `;
        
        usersList.appendChild(userItem);
    });
}

// View user profile
function viewUserProfile(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    // Populate profile modal
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileLocation').textContent = user.location;
    document.getElementById('profileAbout').textContent = user.about;
    document.getElementById('profileAvatar').src = user.avatar;
    
    // Populate skills
    const profileSkills = document.getElementById('profileSkills');
    const profileSkillsGrid = document.getElementById('profileSkillsGrid');
    
    if (profileSkills) {
        profileSkills.innerHTML = user.skills.map(skill => 
            `<span class="skill-tag">${skill.name}</span>`
        ).join('');
    }
    
    if (profileSkillsGrid) {
        profileSkillsGrid.innerHTML = user.skills.map(skill => `
            <div class="skill-item">
                <h4>${skill.name}</h4>
                <p>Level: ${skill.level}</p>
            </div>
        `).join('');
    }
    
    openModal('profileModal');
}

// Mark user as not interested
function markNotInterested(userId) {
    users = users.filter(u => u.id !== userId);
    renderUsersList(users);
    showNotification('User removed from list', 'info');
}

// Apply filters
function applyFilters() {
    const skillFilter = document.getElementById('skillSelect').value;
    const levelFilter = document.getElementById('levelSelect').value;
    
    let filteredUsers = [...sampleUsers];
    
    if (skillFilter) {
        filteredUsers = filteredUsers.filter(user => 
            user.skills.some(skill => skill.name.toLowerCase().includes(skillFilter.toLowerCase()))
        );
    }
    
    if (levelFilter) {
        filteredUsers = filteredUsers.filter(user => 
            user.skills.some(skill => skill.level.toLowerCase() === levelFilter.toLowerCase())
        );
    }
    
    renderUsersList(filteredUsers);
}

// Handle send request
function handleSendRequest() {
    if (!currentUser) {
        showNotification('Please log in to send requests', 'error');
        return;
    }
    
    // In a real app, you would send this to a server
    const request = {
        id: Date.now(),
        from: currentUser.id,
        fromName: currentUser.name,
        to: currentUser.id, // This would be the target user's ID
        status: 'pending',
        timestamp: new Date().toISOString()
    };
    
    notifications.push(request);
    updateNotificationCount();
    
    closeModal('confirmModal');
    closeModal('profileModal');
    
    showNotification('Request sent successfully!', 'success');
}

// Render accepted requests
function renderAcceptedRequests() {
    const requestsList = document.getElementById('acceptedRequestsList');
    if (!requestsList) return;
    
    if (acceptedRequests.length === 0) {
        requestsList.innerHTML = '<p>No accepted requests yet.</p>';
        return;
    }
    
    requestsList.innerHTML = acceptedRequests.map(request => `
        <div class="request-item">
            <div class="request-info">
                <h4>${request.name}</h4>
                <p>${request.skills.join(', ')}</p>
            </div>
            <div class="request-actions">
                <button class="btn btn-primary" onclick="openChat('${request.id}')">
                    <i class="fas fa-comments"></i> Chat
                </button>
                <button class="btn btn-secondary" onclick="startVideoCall('${request.id}')">
                    <i class="fas fa-phone"></i> Call
                </button>
            </div>
        </div>
    `).join('');
}

// Update notification count
function updateNotificationCount() {
    const notificationCount = document.getElementById('notificationCount');
    if (notificationCount) {
        notificationCount.textContent = notifications.length;
    }
}

// Open chat
function openChat(userId) {
    currentChat = userId;
    const chatUserName = document.getElementById('chatUserName');
    if (chatUserName) {
        chatUserName.textContent = 'User'; // In real app, get actual username
    }
    
    // Load chat messages
    loadChatMessages(userId);
    
    closeModal('dashboardModal');
    openModal('chatModal');
}

// Load chat messages
function loadChatMessages(userId) {
    const messagesContainer = document.getElementById('messagesContainer');
    if (!messagesContainer) return;
    
    // In a real app, you would load messages from a server
    messagesContainer.innerHTML = `
        <div class="message received">
            <p>Hello! How can I help you today?</p>
        </div>
        <div class="message sent">
            <p>Hi! I'd like to learn more about your skills.</p>
        </div>
    `;
}

// Send message
function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const messagesContainer = document.getElementById('messagesContainer');
    
    if (!messageInput || !messagesContainer) return;
    
    const message = messageInput.value.trim();
    if (!message) return;
    
    const messageElement = document.createElement('div');
    messageElement.className = 'message sent';
    messageElement.innerHTML = `<p>${message}</p>`;
    
    messagesContainer.appendChild(messageElement);
    messageInput.value = '';
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Simulate reply (in real app, this would come from server)
    setTimeout(() => {
        const replyElement = document.createElement('div');
        replyElement.className = 'message received';
        replyElement.innerHTML = '<p>Thanks for your message! I\'ll get back to you soon.</p>';
        messagesContainer.appendChild(replyElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);
}

// Start video call
function startVideoCall(userId) {
    closeModal('dashboardModal');
    openModal('videoCallModal');
    
    // Initialize video call
    initializeVideoCall();
}

// Initialize video call
async function initializeVideoCall() {
    try {
        localStream = await navigator.mediaDevices.getUserMedia({ 
            video: true, 
            audio: true 
        });
        
        const localVideo = document.getElementById('localVideo');
        if (localVideo) {
            localVideo.srcObject = localStream;
        }
        
        // In a real app, you would establish peer connection here
        showNotification('Video call started', 'success');
        
    } catch (error) {
        console.error('Error accessing media devices:', error);
        showNotification('Could not access camera/microphone', 'error');
    }
}

// Toggle mute
function toggleMute() {
    if (localStream) {
        const audioTrack = localStream.getAudioTracks()[0];
        if (audioTrack) {
            audioTrack.enabled = !audioTrack.enabled;
            const muteBtn = document.getElementById('muteBtn');
            if (muteBtn) {
                muteBtn.innerHTML = audioTrack.enabled ? 
                    '<i class="fas fa-microphone"></i>' : 
                    '<i class="fas fa-microphone-slash"></i>';
            }
        }
    }
}

// Toggle camera
function toggleCamera() {
    if (localStream) {
        const videoTrack = localStream.getVideoTracks()[0];
        if (videoTrack) {
            videoTrack.enabled = !videoTrack.enabled;
            const cameraBtn = document.getElementById('cameraBtn');
            if (cameraBtn) {
                cameraBtn.innerHTML = videoTrack.enabled ? 
                    '<i class="fas fa-video"></i>' : 
                    '<i class="fas fa-video-slash"></i>';
            }
        }
    }
}

// Toggle screen share
function toggleScreenShare() {
    // In a real app, you would implement screen sharing
    showNotification('Screen sharing feature coming soon!', 'info');
}

// End call
function endCall() {
    if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
        localStream = null;
    }
    
    closeModal('videoCallModal');
    showNotification('Call ended', 'info');
}

// Send call message
function sendCallMessage() {
    const callMessageInput = document.getElementById('callMessageInput');
    const callChatMessages = document.getElementById('callChatMessages');
    
    if (!callMessageInput || !callChatMessages) return;
    
    const message = callMessageInput.value.trim();
    if (!message) return;
    
    const messageElement = document.createElement('div');
    messageElement.className = 'message sent';
    messageElement.innerHTML = `<p>${message}</p>`;
    
    callChatMessages.appendChild(messageElement);
    callMessageInput.value = '';
    
    // Scroll to bottom
    callChatMessages.scrollTop = callChatMessages.scrollHeight;
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 4000;
        max-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-out forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        });
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes slideUp {
        0% { transform: translateY(0); }
        100% { transform: translateY(-100%); }
    }
    
    .notification-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: 1rem;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(style);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add some sample accepted requests for demonstration
setTimeout(() => {
    acceptedRequests = [
        {
            id: 'user1',
            name: 'Alex Johnson',
            skills: ['JavaScript', 'React', 'Node.js']
        },
        {
            id: 'user2',
            name: 'Sarah Chen',
            skills: ['Python', 'AI/ML', 'TensorFlow']
        }
    ];
    
    if (currentUser) {
        renderAcceptedRequests();
    }
}, 2000);
