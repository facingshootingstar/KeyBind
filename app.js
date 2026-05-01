// KeyBind — Keyboard Event Tester
const LOCATIONS = ['Standard', 'Left', 'Right', 'Numpad'];
let history = [];

document.addEventListener('keydown', e => {
    e.preventDefault();
    const display = document.getElementById('key-display');
    display.classList.add('active');
    setTimeout(() => display.classList.remove('active'), 200);

    document.getElementById('key-main').textContent = e.key === ' ' ? 'Space' : e.key;
    document.getElementById('info-key').textContent = e.key;
    document.getElementById('info-code').textContent = e.code;
    document.getElementById('info-keycode').textContent = e.keyCode;
    document.getElementById('info-which').textContent = e.which;
    document.getElementById('info-location').textContent = LOCATIONS[e.location] || e.location;
    document.getElementById('info-repeat').textContent = e.repeat ? 'Yes' : 'No';

    document.getElementById('mod-ctrl').classList.toggle('active', e.ctrlKey);
    document.getElementById('mod-shift').classList.toggle('active', e.shiftKey);
    document.getElementById('mod-alt').classList.toggle('active', e.altKey);
    document.getElementById('mod-meta').classList.toggle('active', e.metaKey);

    const combo = [e.ctrlKey && 'Ctrl', e.shiftKey && 'Shift', e.altKey && 'Alt', e.metaKey && 'Meta', e.key === ' ' ? 'Space' : e.key].filter(Boolean).join(' + ');

    document.getElementById('js-code').textContent = `document.addEventListener('keydown', (e) => {\n  if (${e.ctrlKey ? 'e.ctrlKey && ' : ''}${e.shiftKey ? 'e.shiftKey && ' : ''}${e.altKey ? 'e.altKey && ' : ''}e.key === '${e.key}') {\n    e.preventDefault();\n    // Your action here\n  }\n});`;

    history.unshift(combo);
    if (history.length > 20) history.pop();
    document.getElementById('history').innerHTML = history.map(h => `<span class="hist-item">${h}</span>`).join('');
});
