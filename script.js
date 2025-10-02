// Sample Sora invite codes data
let soraInviteCodes = [
    {
        id: 1,
        code: "8RE0P5",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 2,
        code: "GX1MN7",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 3,
        code: "HQ1T4J",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 4,
        code: "CWDX2",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 5,
        code: "NH8SNQ",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 6,
        code: "Q6EGW3",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 7,
        code: "HR5TR1",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 8,
        code: "PNK83G",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 9,
        code: "M9EA16",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 10,
        code: "7QNM67",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 11,
        code: "39A2MH",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 12,
        code: "3AX2D9",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 13,
        code: "0T61AM",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 14,
        code: "4E8J1R",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 15,
        code: "GS41JT",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 16,
        code: "9DXG6P",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 17,
        code: "E9QPCR",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 18,
        code: "717VT7",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 19,
        code: "0N79AW",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 20,
        code: "FGPEB8",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 21,
        code: "G5KQB2",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 22,
        code: "K4W70E",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    },
    {
        id: 23,
        code: "KFHZ5Y",
        description: "Fresh Sora invite code",
        submitter: "Community",
        dateAdded: "2024-10-01",
        status: "active",
        uses: 0
    }
];

let displayedCodes = soraInviteCodes.length; // Show all codes
let filteredCodes = [...soraInviteCodes];

// DOM Elements
const codesGrid = document.getElementById('codesGrid');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderCodes();
    updateStats();
    initializeEventListeners();
    animateCounters();
});

// Render invite codes
function renderCodes() {
    const codesToShow = filteredCodes.slice(0, displayedCodes);
    
    codesGrid.innerHTML = codesToShow.map(code => `
        <div class="code-card" data-code-id="${code.id}">
            <div class="code-value" id="code-${code.id}">${code.code}</div>
            <button class="copy-btn" onclick="copyCode('${code.code}', ${code.id})" id="copy-btn-${code.id}">
                📋 Copy
            </button>
        </div>
    `).join('');
}

// Copy code to clipboard
async function copyCode(code, codeId) {
    try {
        await navigator.clipboard.writeText(code);
        const button = document.getElementById(`copy-btn-${codeId}`);
        const originalText = button.innerHTML;
        
        button.innerHTML = '✅ Copied!';
        button.classList.add('copied');
        
        // Track usage
        const codeIndex = soraInviteCodes.findIndex(c => c.id === codeId);
        if (codeIndex !== -1) {
            soraInviteCodes[codeIndex].uses++;
            updateStats();
        }
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.classList.remove('copied');
        }, 2000);
        
        // Show success message
        showNotification('Sora invite code copied to clipboard!', 'success');
        
    } catch (err) {
        console.error('Failed to copy code: ', err);
        showNotification('Failed to copy code. Please try again.', 'error');
    }
}




// Validate Sora code format
function isValidSoraCode(code) {
    // Basic validation - should contain letters, numbers, and hyphens
    const pattern = /^[A-Z0-9-]{8,20}$/;
    return pattern.test(code) && code.includes('SORA') || code.includes('OPENAI') || code.length >= 8;
}

// Update statistics
function updateStats() {
    // Statistics removed - no longer needed
}

// Format numbers for display
function formatNumber(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
    });
}

// Show notifications
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type === 'success' ? 'success-message' : 'error-message'}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Animate counters - removed since stats are gone
function animateCounters() {
    // No longer needed
}

// Initialize event listeners
function initializeEventListeners() {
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
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Privacy Policy Modal
function showPrivacyPolicy() {
    const modal = createModal('Privacy Policy', `
        <h3>Privacy Policy for Sora Invite Code Hub</h3>
        <p><strong>Last updated:</strong> January 2024</p>
        
        <h4>Information We Collect</h4>
        <p>We collect minimal information to provide our Sora invite code sharing service:</p>
        <ul>
            <li>Sora invite codes you choose to share</li>
            <li>Optional display name for code attribution</li>
            <li>Basic usage statistics for shared codes</li>
        </ul>
        
        <h4>How We Use Information</h4>
        <p>We use the collected information to:</p>
        <ul>
            <li>Display shared Sora invite codes to the community</li>
            <li>Track code usage statistics</li>
            <li>Improve our service quality</li>
        </ul>
        
        <h4>Data Storage</h4>
        <p>This is a static website hosted on GitHub Pages. All shared codes are stored locally in your browser and are not transmitted to external servers.</p>
        
        <h4>Contact</h4>
        <p>For questions about this privacy policy, please contact us through GitHub issues.</p>
    `);
    document.body.appendChild(modal);
}

// Terms of Service Modal
function showTerms() {
    const modal = createModal('Terms of Service', `
        <h3>Terms of Service for Sora Invite Code Hub</h3>
        <p><strong>Last updated:</strong> January 2024</p>
        
        <h4>Acceptance of Terms</h4>
        <p>By using this website, you agree to these terms of service.</p>
        
        <h4>Service Description</h4>
        <p>Sora Invite Code Hub is a community platform for sharing OpenAI Sora invitation codes. This is an unofficial, community-driven resource.</p>
        
        <h4>User Responsibilities</h4>
        <ul>
            <li>Only share legitimate Sora invite codes</li>
            <li>Do not share expired or invalid codes</li>
            <li>Respect the community and other users</li>
            <li>Use shared codes responsibly</li>
        </ul>
        
        <h4>Disclaimers</h4>
        <ul>
            <li>We cannot guarantee the validity of shared Sora invite codes</li>
            <li>This website is not affiliated with OpenAI</li>
            <li>Sora invite codes may expire or become invalid</li>
            <li>Use codes at your own discretion</li>
        </ul>
        
        <h4>Limitation of Liability</h4>
        <p>This service is provided "as is" without warranties. We are not liable for any issues arising from the use of shared Sora invite codes.</p>
    `);
    document.body.appendChild(modal);
}

// Create modal helper function
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        padding: 20px;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 15px;
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
    `;
    
    modalContent.innerHTML = `
        <button onclick="this.closest('.modal').remove()" style="
            position: absolute;
            top: 15px;
            right: 15px;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #666;
        ">&times;</button>
        <div style="margin-right: 30px;">
            ${content}
        </div>
    `;
    
    modal.className = 'modal';
    modal.appendChild(modalContent);
    
    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    return modal;
}

// Add CSS animations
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
`;
document.head.appendChild(style);
