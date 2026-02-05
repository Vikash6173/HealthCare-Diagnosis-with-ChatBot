async function testFetch() {
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        message: document.getElementById('message').value.trim()
    };
    const endpoint = 'https://formspree.io/f/mnnzbpwr';
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(formData)
        });
        const statusDiv = document.getElementById('formStatus');
        if (response.ok) {
            statusDiv.textContent = 'Message sent successfully!';
            statusDiv.style.color = 'green';
        } else {
            statusDiv.textContent = 'Error sending message: ' + response.statusText;
            statusDiv.style.color = 'red';
        }
    } catch (error) {
        const statusDiv = document.getElementById('formStatus');
        statusDiv.textContent = 'Network error: ' + error.message;
        statusDiv.style.color = 'red';
    }
} 