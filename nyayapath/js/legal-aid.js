const form = document.getElementById('aid-form');
const result = document.getElementById('result');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const ticked = form.querySelectorAll('input:checked').length;

  if (ticked > 0) {
    result.innerHTML = '<h3>You may qualify for free legal aid.</h3>' +
      '<ul><li>Visit the District Legal Services Authority at your district court, or the taluka legal services committee.</li>' +
      '<li>Carry an ID proof and your case papers.</li>' +
      '<li>For free advice by phone or video, use Tele-Law at a Common Service Centre.</li></ul>';
  } else {
    result.innerHTML = '<h3>You may not qualify on these answers.</h3>' +
      '<p>Rules differ by state, so you can still ask the District Legal Services Authority at your district court.</p>';
  }
  result.classList.add('show');
});
