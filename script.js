document.getElementById('generate-btn').addEventListener('click', async () => {
    
    const resultElement = document.getElementById('password-result');
    resultElement.textContent = "Generating..."; 

    try {
        const response = await fetch('http://127.0.0.1:5001/api/v1/generate');
        
        const data = await response.json();
        
        resultElement.textContent = data.password;

    } catch (error) {
        console.error('Error fetching password:', error);
        resultElement.textContent = "Error: Could not connect to API. Is the server running?";
    }
});