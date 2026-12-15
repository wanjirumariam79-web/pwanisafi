// All reports remain local. No network requests or personal data collection.
function readReports() {
    try {
        const data = JSON.parse(localStorage.getItem('ps-reports') || '[]');
        return Array.isArray(data) ? data : [];
    } catch (e) {
        return [];
    }
}

function saveReports(data) {
    localStorage.setItem('ps-reports', JSON.stringify(data));
}

function node(tag, text, cls) {
    const el = document.createElement(tag);
    el.textContent = text;
    if (cls) el.className = cls;
    return el;
}

function download(name, text) {
    const url = URL.createObjectURL(
        new Blob([text], { type: 'text/plain;charset=utf-8' }),
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
// Update the description character counter.

function updateCharacterCount() {

    const description = $('description');
    const counter = $('charCount');

    if (!description || !counter) return;

    const count = description.value.length;

    counter.textContent = count;

    counter.parentElement.classList.toggle(
        'near-limit',
        count >= 900 && count < 1000
    );

    counter.parentElement.classList.toggle(
        'at-limit',
        count >= 1000
    );

}

// Listen for changes in the description field.

if ($('description')) {
    $('description').addEventListener(
        'input',
        updateCharacterCount
    );

    updateCharacterCount();
}
// Display success or error messages.

function showReportStatus(message, type) {

    const status = $('reportStatus');

    status.textContent = message;

    status.className = type;

}
function renderReports() {
    if (!$('reports')) return;

    const root = $('reports');
    root.replaceChildren();
    const reports = readReports();

    if (!reports.length) {
        root.append(node('p', tr('No saved reports yet.', 'Hakuna taarifa bado.')));
    }

    reports.forEach((r) => {
        const item = node('article', '', 'report-item');
        item.append(
            node('strong', r.issue + ' — ' + r.area),
            node('p', r.landmark + ' | ' + r.description),
            node('small', new Date(r.date).toLocaleString()),
        );

        const exportBtn = node('button', tr('Download', 'Pakua'), 'btn');
        exportBtn.onclick = () =>
            download(
                'report-' + r.id + '.txt',
                `${r.issue}\n${r.area}\n${r.landmark}\n${r.description}\n${r.date}\nSaved locally; not submitted.`,
            );

        const del = node('button', tr('Delete', 'Futa'), 'btn');
        del.onclick = () => {
            try {
                if (!confirm(tr(
  'Are you sure you want to delete this report?',
  'Je, una uhakika unataka kufuta taarifa hii?'
))) {
  return;
}
                saveReports(readReports().filter((x) => x.id !== r.id));
                renderReports();
            } catch (e) {
                $('reportStatus').textContent = tr(
                    'Unable to delete.',
                    'Imeshindikana kufuta.',
                );
            }
        };

        item.append(document.createElement('br'), exportBtn, del);
        root.append(item);
    });
}

if ($('reportForm')) {
    $('reportForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const landmark = $('landmark').value.trim();
        const description = $('description').value.trim();

        if (!$('issue').value || !$('area').value || !landmark || !description) {
  showReportStatus(
    tr(
      'Please complete all required fields.',
      'Tafadhali jaza sehemu zote zinazohitajika.'
    ),
    'error'
  );
  return;
}

        try {
            saveReports([
                {
                    id:
                        Date.now().toString(36) +
                        Math.random().toString(36).slice(2, 7),
                    issue: $('issue').value,
                    area: $('area').value,
                    landmark,
                    description,
                    date: new Date().toISOString(),
                },
                ...readReports(),
            ]);
            e.target.reset();
            updateCharacterCount();
            showReportStatus(
                tr(
                    'Report saved successfully on this device. Not submitted to authorities.',
                    'Taarifa imehifadhiwa kwenye kifaa hiki. Haijatumwa kwa mamlaka.'
                ),
                'success'
            );
            renderReports();
        } catch (e) {
            showReportStatus(
                tr(
                    'Unable to save report. Browser storage may be unavailable.',
                    'Imeshindikana kuhifadhi taarifa. Huenda hifadhi ya kivinjari haipatikani.'
                ),
                'error'
            );
        }
    });
}

function renderWaste() {
    if (!$('waste')) return;

    const select = $('waste');
    const old = select.value || '0';
    select.replaceChildren();
    wasteData.forEach((w, i) => {
        const o = node('option', tr(w[0], w[1]));
        o.value = i;
        select.append(o);
    });
    select.value = old;
    showWaste();
}

function showWaste() {
    const w = wasteData[Number($('waste').value)];

    if (!w) return;

    // Display waste sorting guidance.
    $('sortResult').textContent = tr(w[2], w[3]);

    // Display creative reuse ideas.
    const idea = reuseData[w[0]];

    $('reusePhotos').hidden = true;

    if (idea) {
        $('reuseResult').textContent = tr(idea[0], idea[1]);

        // Display photographs when available.
        if (idea[2] && idea[3]) {
            $('beforePhoto').src = 'assets/images/' + idea[2];
            $('afterPhoto').src = 'assets/images/' + idea[3];

            $('beforePhoto').alt = tr(w[0], w[1]);
            $('afterPhoto').alt = tr(idea[0], idea[1]);

            $('reusePhotos').hidden = false;
        }
    } else {
        $('reuseResult').textContent = tr(
            'No reuse idea available yet.',
            'Hakuna wazo la matumizi mapya kwa sasa.'
        );
    }
}

if ($('waste')) $('waste').addEventListener('change', showWaste);

function renderDirectory() {
    if (!$('directory')) return;

    const q = $('search').value.toLowerCase().trim();
    const type = $('material').value;
    const root = $('directory');
    root.replaceChildren();

    initiatives
    .filter(
        (x) =>
            (type === 'All' || x.type === type ||
            (x.materials && x.materials.includes(type))) &&
            (x.name + ' ' + x.en + ' ' + x.sw).toLowerCase().includes(q),
    )
    .forEach((x) => {
            const c = node('article', '', 'card');
            c.append(
                node('h3', x.name),
                node('p', tr(x.en, x.sw)),
                node(
                    'p',
                    tr(
                        'Contact the organisation to confirm services and drop-off availability.',
                        'Wasiliana na shirika kuthibitisha huduma na maeneo ya kupokea taka.',
                    ),
                ),
            );
            root.append(c);
            // Display contact details when available.

if (x.location) {
  c.append(node('p', tr('Location: ', 'Eneo: ') + x.location));
}

if (x.phone) {
  const phone = node('a', tr('Phone: ', 'Simu: ') + x.phone);
  phone.href = 'tel:' + x.phone;
  c.append(phone);
}

if (x.email) {
  const email = node('a', tr('Email: ', 'Barua pepe: ') + x.email);
  email.href = 'mailto:' + x.email;
  c.append(email);
}

if (x.website) {
  const link = node('a', tr('Visit official page', 'Tembelea ukurasa rasmi'));
  link.href = x.website;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  c.append(link);
}
        });

    if (!root.children.length) {
        root.append(node('p', tr('No matching initiatives.', 'Hakuna miradi inayolingana.')));
    }
}

if ($('search')) {
    $('search').addEventListener('input', renderDirectory);
    $('material').addEventListener('change', renderDirectory);
}

if ($('pledgeForm')) {
    $('pledgeForm').addEventListener('submit', (e) => {
        e.preventDefault();
        try {
            localStorage.setItem('ps-pledge', $('pledge').value);
            $('pledgeStatus').textContent = tr(
                'Personal pledge saved on this device.',
                'Ahadi imehifadhiwa kwenye kifaa hiki.',
            );
        } catch (e) {
            $('pledgeStatus').textContent = tr(
                'Storage unavailable.',
                'Hifadhi haipatikani.',
            );
        }
    });
}

if ($('clearData')) {
    $('clearData').onclick = () => {
        if (confirm(tr('Delete all PwaniSafi data?', 'Futa taarifa zote za PwaniSafi?'))) {
            try {
                ['ps-reports', 'ps-pledge', 'ps-language'].forEach((k) =>
                    localStorage.removeItem(k),
                );
                $('privacyStatus').textContent = tr(
                    'Local data deleted.',
                    'Taarifa zimefutwa.',
                );
            } catch (e) {
                $('privacyStatus').textContent = tr(
                    'Unable to clear storage.',
                    'Imeshindikana kufuta.',
                );
            }
        }
    };
}

function refresh() {
    renderReports();
    renderWaste();
    renderDirectory();
}

document.addEventListener('languagechange', refresh);
refresh();
