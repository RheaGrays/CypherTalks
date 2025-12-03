// ==================== CIPHER IMPLEMENTATIONS ====================

function shiftEncrypt(text, shift) {
    shift = parseInt(shift) % 26;
    return text.split('').map(char => {
        if (char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const base = code >= 65 && code <= 90 ? 65 : 97;
            return String.fromCharCode(((code - base + shift) % 26) + base);
        }
        return char;
    }).join('');
}

function shiftDecrypt(text, shift) {
    return shiftEncrypt(text, 26 - (parseInt(shift) % 26));
}

function vigenereEncrypt(text, key) {
    key = key.toUpperCase().replace(/[^A-Z]/g, '');
    if (!key) return text;
    
    let result = '';
    let keyIndex = 0;
    
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const base = code >= 65 && code <= 90 ? 65 : 97;
            const shift = key[keyIndex % key.length].charCodeAt(0) - 65;
            result += String.fromCharCode(((code - base + shift) % 26) + base);
            keyIndex++;
        } else {
            result += char;
        }
    }
    return result;
}

function vigenereDecrypt(text, key) {
    key = key.toUpperCase().replace(/[^A-Z]/g, '');
    if (!key) return text;
    
    let result = '';
    let keyIndex = 0;
    
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const base = code >= 65 && code <= 90 ? 65 : 97;
            const shift = key[keyIndex % key.length].charCodeAt(0) - 65;
            result += String.fromCharCode(((code - base - shift + 26) % 26) + base);
            keyIndex++;
        } else {
            result += char;
        }
    }
    return result;
}

function createPlayfairMatrix(key) {
    key = key.toUpperCase().replace(/[^A-Z]/g, '').replace(/J/g, 'I');
    const matrix = [];
    const used = new Set();
    const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';
    
    for (const char of key) {
        if (!used.has(char)) {
            matrix.push(char);
            used.add(char);
        }
    }
    
    for (const char of alphabet) {
        if (!used.has(char)) {
            matrix.push(char);
        }
    }
    
    return matrix;
}

function findPosition(matrix, char) {
    const index = matrix.indexOf(char);
    return [Math.floor(index / 5), index % 5];
}

function playfairEncrypt(text, key) {
    const matrix = createPlayfairMatrix(key);
    text = text.toUpperCase().replace(/[^A-Z]/g, '').replace(/J/g, 'I');
    
    const pairs = [];
    for (let i = 0; i < text.length; i += 2) {
        let a = text[i];
        let b = text[i + 1] || 'X';
        if (a === b) b = 'X';
        pairs.push([a, b]);
    }
    
    let result = '';
    for (const [a, b] of pairs) {
        const [row1, col1] = findPosition(matrix, a);
        const [row2, col2] = findPosition(matrix, b);
        
        if (row1 === row2) {
            result += matrix[row1 * 5 + (col1 + 1) % 5];
            result += matrix[row2 * 5 + (col2 + 1) % 5];
        } else if (col1 === col2) {
            result += matrix[((row1 + 1) % 5) * 5 + col1];
            result += matrix[((row2 + 1) % 5) * 5 + col2];
        } else {
            result += matrix[row1 * 5 + col2];
            result += matrix[row2 * 5 + col1];
        }
    }
    
    return result;
}

function playfairDecrypt(text, key) {
    const matrix = createPlayfairMatrix(key);
    text = text.toUpperCase().replace(/[^A-Z]/g, '');
    
    let result = '';
    for (let i = 0; i < text.length; i += 2) {
        const a = text[i];
        const b = text[i + 1];
        
        const [row1, col1] = findPosition(matrix, a);
        const [row2, col2] = findPosition(matrix, b);
        
        if (row1 === row2) {
            result += matrix[row1 * 5 + (col1 + 4) % 5];
            result += matrix[row2 * 5 + (col2 + 4) % 5];
        } else if (col1 === col2) {
            result += matrix[((row1 + 4) % 5) * 5 + col1];
            result += matrix[((row2 + 4) % 5) * 5 + col2];
        } else {
            result += matrix[row1 * 5 + col2];
            result += matrix[row2 * 5 + col1];
        }
    }
    
    return result;
}

function railfenceEncrypt(text, rails) {
    rails = parseInt(rails);
    if (rails < 2) rails = 2;
    
    const fence = Array(rails).fill('').map(() => []);
    let rail = 0;
    let direction = 1;
    
    for (const char of text) {
        fence[rail].push(char);
        rail += direction;
        
        if (rail === 0 || rail === rails - 1) {
            direction *= -1;
        }
    }
    
    return fence.flat().join('');
}

function railfenceDecrypt(text, rails) {
    rails = parseInt(rails);
    if (rails < 2) rails = 2;
    
    const fence = Array(rails).fill('').map(() => []);
    const pattern = [];
    let rail = 0;
    let direction = 1;
    
    for (let i = 0; i < text.length; i++) {
        pattern.push(rail);
        rail += direction;
        if (rail === 0 || rail === rails - 1) {
            direction *= -1;
        }
    }
    
    let index = 0;
    for (let r = 0; r < rails; r++) {
        for (let i = 0; i < pattern.length; i++) {
            if (pattern[i] === r) {
                fence[r].push(text[index++]);
            }
        }
    }
    
    let result = '';
    rail = 0;
    direction = 1;
    const indices = Array(rails).fill(0);
    
    for (let i = 0; i < text.length; i++) {
        result += fence[rail][indices[rail]++];
        rail += direction;
        if (rail === 0 || rail === rails - 1) {
            direction *= -1;
        }
    }
    
    return result;
}

function columnarEncrypt(text, key) {
    key = key.toUpperCase().replace(/[^A-Z]/g, '');
    if (!key) return text;
    
    const numCols = key.length;
    const numRows = Math.ceil(text.length / numCols);
    
    const grid = [];
    let index = 0;
    for (let r = 0; r < numRows; r++) {
        const row = [];
        for (let c = 0; c < numCols; c++) {
            row.push(text[index++] || 'X');
        }
        grid.push(row);
    }
    
    const keyOrder = key.split('').map((char, i) => ({ char, i }))
        .sort((a, b) => a.char.localeCompare(b.char))
        .map(x => x.i);
    
    let result = '';
    for (const col of keyOrder) {
        for (const row of grid) {
            result += row[col];
        }
    }
    
    return result;
}

function columnarDecrypt(text, key) {
    key = key.toUpperCase().replace(/[^A-Z]/g, '');
    if (!key) return text;
    
    const numCols = key.length;
    const numRows = Math.ceil(text.length / numCols);
    
    const keyOrder = key.split('').map((char, i) => ({ char, i }))
        .sort((a, b) => a.char.localeCompare(b.char))
        .map(x => x.i);
    
    const grid = Array(numRows).fill(0).map(() => Array(numCols).fill(''));
    
    let index = 0;
    for (const col of keyOrder) {
        for (let r = 0; r < numRows; r++) {
            grid[r][col] = text[index++] || '';
        }
    }
    
    let result = '';
    for (const row of grid) {
        result += row.join('');
    }
    
    return result.replace(/X+$/, '');
}

// ==================== APPLICATION LOGIC ====================

const messages = [];
let currentDecryptMessage = null;

const cipherDescriptions = {
    shift: 'Shift each letter by a fixed number (e.g., key=3)',
    vigenere: 'Use keyword to shift letters (e.g., key=SECRET)',
    playfair: '5×5 matrix encryption (e.g., key=MONARCHY)',
    railfence: 'Zigzag pattern (e.g., key=3 rails)',
    columnar: 'Column transposition (e.g., key=ZEBRA)'
};

function encryptMessage(text, cipher, key) {
    try {
        switch(cipher) {
            case 'shift': return shiftEncrypt(text, key);
            case 'vigenere': return vigenereEncrypt(text, key);
            case 'playfair': return playfairEncrypt(text, key);
            case 'railfence': return railfenceEncrypt(text, key);
            case 'columnar': return columnarEncrypt(text, key);
            default: return text;
        }
    } catch(e) {
        return text;
    }
}

function decryptMessage(text, cipher, key) {
    try {
        switch(cipher) {
            case 'shift': return shiftDecrypt(text, key);
            case 'vigenere': return vigenereDecrypt(text, key);
            case 'playfair': return playfairDecrypt(text, key);
            case 'railfence': return railfenceDecrypt(text, key);
            case 'columnar': return columnarDecrypt(text, key);
            default: return text;
        }
    } catch(e) {
        throw new Error('Decryption failed');
    }
}

function formatTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function sendMessage(userId) {
    const input = document.getElementById(`input${userId}`);
    const cipher = document.getElementById(`cipher${userId}`).value;
    const key = document.getElementById(`key${userId}`).value.trim();
    const text = input.value.trim();

    if (!text) {
        alert('Please enter a message!');
        return;
    }

    if (!key) {
        alert('Please enter an encryption key!');
        return;
    }

    const encrypted = encryptMessage(text, cipher, key);

    const message = {
        id: Date.now(),
        sender: userId,
        senderName: userId === 1 ? 'Alice' : 'Bob',
        original: text,
        encrypted: encrypted,
        cipher: cipher,
        key: key,
        time: formatTime(),
        decrypted: {} // Track which users have decrypted
    };

    messages.push(message);
    updateAllChats();
    input.value = '';
}

function openDecryptModal(messageId, viewerUserId = null) {
    const message = messages.find(m => m.id === messageId);
    if (!message) return;

    currentDecryptMessage = { message, viewerUserId };

    document.getElementById('modalCipher').innerText = message.cipher;
    document.getElementById('modalEncrypted').innerText = message.encrypted;
    document.getElementById('decryptKeyInput').value = '';
    document.getElementById('decryptResult').innerHTML = '';

    // Show modal
    document.getElementById('decryptModal').style.display = 'block';
    document.getElementById('decryptKeyInput').focus();
}

// Close modal
function closeDecryptModal() {
    document.getElementById('decryptModal').style.display = 'none';
    currentDecryptMessage = null;
}

// Handle decrypt button inside modal
document.getElementById('decryptBtn').addEventListener('click', () => {
    const key = document.getElementById('decryptKeyInput').value.trim();
    const resultEl = document.getElementById('decryptResult');

    if (!currentDecryptMessage) {
        resultEl.innerHTML = '<div class="error-message">No message selected.</div>';
        return;
    }

    try {
        const plain = decryptMessage(currentDecryptMessage.message.encrypted, currentDecryptMessage.message.cipher, key);
        resultEl.innerHTML = `<div class="decrypted-message"><strong>Decrypted:</strong> ${plain}</div>`;

        // Mark as decrypted for the viewer (if viewer provided)
        const vid = currentDecryptMessage.viewerUserId;
        if (vid) {
            currentDecryptMessage.message.decrypted[vid] = true;
        }
        updateAllChats();
    } catch (e) {
        resultEl.innerHTML = `<div class="error-message">Decryption failed: ${e.message || 'Invalid key'}</div>`;
    }
});

document.getElementById('closeModalBtn').addEventListener('click', closeDecryptModal);

// Close modal when clicking outside content
document.getElementById('decryptModal').addEventListener('click', (ev) => {
    if (ev.target === document.getElementById('decryptModal')) {
        closeDecryptModal();
    }
});

function createMessageBubble(msg, viewerId) {
    const isSender = msg.sender === viewerId;
    const wrapper = document.createElement('div');
    wrapper.className = 'message ' + (isSender ? 'message-sent' : 'message-received');

    const info = document.createElement('div');
    info.className = 'message-info';
    info.innerText = `${msg.senderName} • ${msg.time} • ${msg.cipher.toUpperCase()}`;

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble ' + (isSender ? 'bubble-sent' : 'bubble-received');
    bubble.innerText = msg.encrypted;
    bubble.title = 'Click to attempt decryption';
    bubble.addEventListener('click', () => openDecryptModal(msg.id, viewerId));

    wrapper.appendChild(info);
    wrapper.appendChild(bubble);

    // If the message was decrypted by this viewer, show decrypted text
    if (viewerId && msg.decrypted && msg.decrypted[viewerId]) {
        const decryptedDiv = document.createElement('div');
        decryptedDiv.className = 'message-label';
        decryptedDiv.innerText = `Decrypted: ${msg.original}`;
        wrapper.appendChild(decryptedDiv);
    }

    return wrapper;
}

function updateAllChats() {
    const chat1 = document.getElementById('chat1');
    const chat2 = document.getElementById('chat2');
    const stranger = document.getElementById('strangerChat');

    chat1.innerHTML = '';
    chat2.innerHTML = '';
    stranger.innerHTML = '';

    for (const msg of messages) {
        // Add to user 1 view
        chat1.appendChild(createMessageBubble(msg, 1));

        // Add to user 2 view
        chat2.appendChild(createMessageBubble(msg, 2));

        // Stranger view: no viewer id provided
        const strangerBubble = document.createElement('div');
        strangerBubble.className = 'stranger-message';

        const sb = document.createElement('div');
        sb.className = 'stranger-bubble';
        sb.innerText = msg.encrypted;
        sb.title = `${msg.cipher.toUpperCase()} • Click to attempt decryption`;
        sb.addEventListener('click', () => openDecryptModal(msg.id, null));

        const meta = document.createElement('div');
        meta.className = 'message-info';
        meta.innerText = `${msg.senderName} • ${msg.time}`;

        strangerBubble.appendChild(meta);
        strangerBubble.appendChild(sb);
        stranger.appendChild(strangerBubble);
    }

    // Auto-scroll to bottom for each
    chat1.scrollTop = chat1.scrollHeight;
    chat2.scrollTop = chat2.scrollHeight;
    stranger.scrollTop = stranger.scrollHeight;
}

// Wire up send buttons
document.getElementById('send1').addEventListener('click', () => sendMessage(1));
document.getElementById('send2').addEventListener('click', () => sendMessage(2));

// Update cipher info text when selection changes
document.getElementById('cipher1').addEventListener('change', (e) => {
    document.getElementById('info1').innerText = cipherDescriptions[e.target.value] || '';
});
document.getElementById('cipher2').addEventListener('change', (e) => {
    document.getElementById('info2').innerText = cipherDescriptions[e.target.value] || '';
});

// Initialize info texts
document.getElementById('info1').innerText = cipherDescriptions[document.getElementById('cipher1').value];
document.getElementById('info2').innerText = cipherDescriptions[document.getElementById('cipher2').value];

// Initial render (in case there are preloaded messages)
updateAllChats();