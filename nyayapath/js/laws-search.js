const laws = [
  ['IPC 302', 'Murder', 'BNS 103'],
  ['IPC 304A', 'Death by negligence', 'BNS 106(1)'],
  ['IPC 304B', 'Dowry death', 'BNS 80'],
  ['IPC 306', 'Abetment of suicide', 'BNS 108'],
  ['IPC 307', 'Attempt to murder', 'BNS 109'],
  ['IPC 323', 'Voluntarily causing hurt', 'BNS 115'],
  ['IPC 354', 'Assault on a woman to outrage modesty', 'BNS 74'],
  ['IPC 375/376', 'Rape', 'BNS 63/64'],
  ['IPC 378/379', 'Theft', 'BNS 303'],
  ['IPC 392', 'Robbery', 'BNS 309'],
  ['IPC 406', 'Criminal breach of trust', 'BNS 316'],
  ['IPC 420', 'Cheating', 'BNS 318'],
  ['IPC 498A', 'Cruelty by husband or his relatives', 'BNS 85'],
  ['IPC 499/500', 'Defamation', 'BNS 356'],
  ['IPC 506', 'Criminal intimidation', 'BNS 351'],
  ['IPC 509', 'Insulting the modesty of a woman', 'BNS 79'],
  ['IPC 120B', 'Criminal conspiracy', 'BNS 61(2)'],
  ['CrPC 41', 'Arrest without warrant', 'BNSS 35'],
  ['CrPC 125', 'Maintenance', 'BNSS 144'],
  ['CrPC 154', 'FIR', 'BNSS 173'],
  ['CrPC 156(3)', 'Magistrate orders investigation', 'BNSS 175(3)'],
  ['CrPC 161', 'Police record witness statements', 'BNSS 180'],
  ['CrPC 164', 'Statement before a magistrate', 'BNSS 183'],
  ['CrPC 173', 'Police final report', 'BNSS 193'],
  ['CrPC 437', 'Bail in non-bailable cases', 'BNSS 480'],
  ['CrPC 438', 'Anticipatory bail', 'BNSS 482']
];

const rows = document.getElementById('rows');
const found = document.getElementById('found');
const search = document.getElementById('search');

function show(text) {
  rows.innerHTML = '';
  let n = 0;
  laws.forEach(function (law) {
    if (law.join(' ').toLowerCase().includes(text.toLowerCase())) {
      rows.innerHTML += '<tr><td>' + law[0] + '</td><td>' + law[1] + '</td><td><strong>' + law[2] + '</strong></td></tr>';
      n++;
    }
  });
  found.textContent = n + ' result(s)';
}

search.addEventListener('input', function () { show(search.value); });
show('');
