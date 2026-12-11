const pages = [
  ['index', 'Home'], ['fir-guide', 'FIR Guide'], ['cyber-fraud', 'Cyber Fraud'],
  ['legal-aid', 'Legal Aid'], ['new-laws', 'New Laws'],
  ['complaint-letter', 'Complaint Letter'], ['resources', 'Resources']
];
const current = location.pathname.split('/').pop().replace('.html', '') || 'index';

let links = '';
pages.forEach(function (p) {
  const active = p[0] === current ? ' class="active"' : '';
  links += '<li><a href="' + p[0] + '.html"' + active + '>' + p[1] + '</a></li>';
});

document.body.insertAdjacentHTML('afterbegin',
  '<div id="progress"></div><nav><a class="logo" href="index.html">Nyaya<span>Path</span></a><ul>' + links + '</ul></nav>');

document.body.insertAdjacentHTML('beforeend',
  '<footer><p>SDG 16 project: Peace, Justice and Strong Institutions</p>' +
  '<p>Shah &amp; Anchor Kutchhi Engineering College</p>' +
  '<p>This site gives general information. It is not legal advice.</p></footer>');
