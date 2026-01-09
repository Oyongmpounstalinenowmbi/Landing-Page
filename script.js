// Function to generate random integers
function generateRandomIntegers() {
    for (let i = 1; i <= 6; i++) {
        document.getElementById('input' + i).value = Math.floor(Math.random() * 100);
    }
}

// Function to check if the post input matches the generated numbers
function checkAuth() {
    const postInput = document.getElementById('post-input').value;
    const generatedValues = [];
    
    // Get all generated numbers from the readonly inputs
    for (let i = 1; i <= 6; i++) {
        generatedValues.push(document.getElementById('input' + i).value);
    }

    // Check if the post input matches any of the generated numbers
    if (generatedValues.includes(postInput)) {
        setTimeout(function() {
            window.location.href = 'portal.html';  // Redirect to portal after 2000ms
        }, 2000);
    } else {
        alert('NOT eligible');  // Show alert if not eligible
    }
}

// Call generateRandomIntegers every 5000ms to update the inputs
setInterval(generateRandomIntegers, 5000);

// Initialize random numbers on page load
generateRandomIntegers();
