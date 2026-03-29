
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});


document.querySelector('.btn').addEventListener('click', () => {
  alert('Downloading Resume...');
});


document.getElementById('feedbackForm').addEventListener('submit', function(e) {
  e.preventDefault();

  document.getElementById('responseMsg').innerText =
    "Thanks for your feedback!";

  this.reset();
});