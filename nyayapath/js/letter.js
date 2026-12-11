const form = document.getElementById('letter-form');
const output = document.getElementById('output');
const letter = document.getElementById('letter');

function value(id) {
  return document.getElementById(id).value;
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const today = new Date().toLocaleDateString('en-IN');

  letter.textContent =
    'To,\nThe Superintendent of Police,\n' + value('district') + '\n\n' +
    'Date: ' + today + '\n\n' +
    'Subject: Refusal to register my FIR at ' + value('ps') + ' Police Station\n\n' +
    'Respected Sir/Madam,\n\n' +
    'I, ' + value('name') + ', living at ' + value('address') + ', state that on ' +
    value('incident') + ' the following happened:\n\n' + value('details') + '\n\n' +
    'On ' + value('refused') + ' I went to ' + value('ps') + ' Police Station to report this. ' +
    'The officer did not register my FIR.\n\n' +
    'Under Section 173(4) of the Bharatiya Nagarik Suraksha Sanhita, 2023, I request you to ' +
    'register my FIR or have it registered, and to begin an investigation.\n\n' +
    'Yours faithfully,\n' + value('name') + '\nPhone: ' + value('phone');

  output.classList.add('show');
  output.scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('copy').addEventListener('click', function () {
  navigator.clipboard.writeText(letter.textContent);
  this.textContent = 'Copied';
});

document.getElementById('print').addEventListener('click', function () {
  window.print();
});
