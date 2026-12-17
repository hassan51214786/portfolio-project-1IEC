'use strict';

// This simulation uses only fictional examples. It never connects to a Zap.
const samples = [
  ['Sara Malik', 'sara@example.com', 'Could we talk about a website for my bakery this Thursday?'],
  ['Zain Khan', 'zain@example.com', 'Can you photograph twelve products for our spring collection?'],
  ['Noor Ali', 'noor@example.com', 'Do you offer a weekend session for first-time founders?']
];
const el = id => document.getElementById(id);
const rows = [...document.querySelectorAll('#events details')];
const choice = el('case');
const run = el('run');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function outputs(index) {
  const [name, email, message] = samples[index];
  const topic = choice.options[index].text;
  return [
    ['New row', name, email, topic, message].join('\n'),
    'To the owner\nNew inquiry from ' + name + ' · ' + topic + '\n\n' + message + '\nReply to ' + email,
    'To ' + email + '\nWe received your inquiry\n\nHi ' + name.split(' ')[0] +
      ', thanks for getting in touch about ' + topic.toLowerCase() + '. We’ll review your request and follow up by email.',
    '#leads\n' + name + ' requested ' + topic.toLowerCase() + '. Review the latest row in the lead log before following up.'
  ];
}

function updateCount(n) {
  el('progress').value = n;
  el('count').textContent = n + ' of ' + rows.length;
}

function selectSample() {
  const i = choice.selectedIndex;
  const [name, address, question] = samples[i];
  el('name').textContent = name;
  el('address').textContent = address;
  el('question').textContent = question;
  const preview = outputs(i);
  rows.forEach((row, j) => {
    row.open = false;
    row.classList.remove('done');
    row.querySelector('.num').textContent = '0' + (j + 1);
    row.querySelector('p').textContent = preview[j];
  });
  run.querySelector('span').textContent = 'Run sample';
  el('tip').textContent = 'Expand a step to preview its output.';
  updateCount(0);
}

async function simulate() {
  selectSample();
  choice.disabled = run.disabled = true;
  run.querySelector('span').textContent = 'Running…';
  el('tip').textContent = 'Processing the sample form…';
  try {
    for (const [i, row] of rows.entries()) {
      if (!reduceMotion.matches) await new Promise(resolve => setTimeout(resolve, 380));
      row.classList.add('done');
      row.querySelector('.num').textContent = '✓';
      updateCount(i + 1);
    }
    rows[2].open = true;
    el('tip').textContent = 'Simulation complete. Review each action above. No data was sent.';
  } finally {
    choice.disabled = run.disabled = false;
    run.querySelector('span').textContent = 'Run again';
  }
}
choice.addEventListener('change', selectSample);
run.addEventListener('click', simulate);
selectSample();
