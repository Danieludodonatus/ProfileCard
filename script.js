const timeElement = document.querySelector('[data-testid="test-user-time"]');
const avatarImg = document.querySelector('[data-testid="test-user-avatar"]');
const fileInput = document.getElementById('avatarUpload');

// Display current time in milliseconds
function updateTime() {
  timeElement.textContent = Date.now();
}
updateTime();
setInterval(updateTime, 1000);

// Handle avatar upload
fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      avatarImg.src = reader.result;
    };
    reader.readAsDataURL(file);
  }
});