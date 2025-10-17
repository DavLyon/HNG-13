document.addEventListener('DOMContentLoaded', () => {
    const userTimeElement = document.querySelector('[data-testid="test-user-time"]');
    const userAvatarElement = document.querySelector('[data-testid="test-user-avatar"]');

    // Function to update current time in milliseconds
    const updateTime = () => {
        userTimeElement.textContent = `Current time: ${Date.now()} ms`;
    };

    // Update time initially
    updateTime();

    // Update time every second (or adjust interval as needed for reasonable updates)
    // For this example, we'll update every second.
    setInterval(updateTime, 1000);

    // --- Avatar Handling (Example: Simulating an upload or dynamic URL) ---
    // You could have an input type="file" for real uploads,
    // or fetch from an API. For this example, we'll just show how to change it.
    
    // Example: Dynamically change avatar after a delay
    setTimeout(() => {
        const newAvatarUrl = 'https://picsum.photos/seed/profile/150/150'; // A different random image
        if (userAvatarElement) {
            userAvatarElement.src = newAvatarUrl;
            userAvatarElement.alt = 'Updated User Avatar'; // Update alt text too
        }
    }, 5000); // Change avatar after 5 seconds

    // Example: If you had an input file element:
    /*
    const avatarUploadInput = document.createElement('input');
    avatarUploadInput.type = 'file';
    avatarUploadInput.accept = 'image/*';
    avatarUploadInput.style.display = 'none'; // Hide it

    avatarUploadInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                userAvatarElement.src = e.target.result;
                userAvatarElement.alt = `Uploaded image of user`;
            };
            reader.readAsDataURL(file);
        }
    });

    // To trigger this, you might have a button:
    // const changeAvatarButton = document.createElement('button');
    // changeAvatarButton.textContent = 'Change Avatar';
    // changeAvatarButton.onclick = () => avatarUploadInput.click();
    // document.querySelector('.profile-avatar-wrapper').appendChild(changeAvatarButton);
    // document.querySelector('.profile-avatar-wrapper').appendChild(avatarUploadInput);
    */
});