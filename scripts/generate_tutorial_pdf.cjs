const fs = require('fs');
const path = require('path');
const PDFDocument = require(path.resolve(__dirname, '../.doc-tools/node_modules/pdfkit'));

const sourcePath = path.resolve(__dirname, '../docs/panduan-pembelajaran-crud-laravel.md');
const outputPath = path.resolve(__dirname, '../docs/panduan-pembelajaran-crud-laravel.pdf');
const markdown = fs.readFileSync(sourcePath, 'utf8').replace(/\r\n/g, '\n');

const doc = new PDFDocument({
  size: 'A4',
  margin: 56,
  bufferPages: true,
  info: {
    Title: 'Panduan Pembelajaran CRUD Laravel',
    Author: 'OpenAI Codex',
    Subject: 'Modul belajar Laravel CRUD',
    Keywords: 'Laravel, CRUD, PDF, tutorial, pembelajaran',
  },
});

doc.pipe(fs.createWriteStream(outputPath));

const colors = {
  ink: '#111827',
  text: '#1f2937',
  muted: '#6b7280',
  accent: '#0f766e',
  accentSoft: '#dff7f3',
  border: '#d1d5db',
  borderSoft: '#e5e7eb',
  panel: '#f8fafc',
  codeBg: '#f8fafc',
  codeBorder: '#cbd5e1',
  white: '#ffffff',
};

const pageWidth = () => doc.page.width - doc.page.margins.left - doc.page.margins.right;
const contentLeft = () => doc.page.margins.left;
const contentRight = () => doc.page.width - doc.page.margins.right;
const contentBottom = () => doc.page.height - doc.page.margins.bottom;

function addPageIfNeeded(extraHeight = 24) {
  if (doc.y + extraHeight > contentBottom()) {
    doc.addPage();
  }
}

function textWidth(extra = {}) {
  return {
    width: pageWidth(),
    ...extra,
  };
}

function stripMarkdownInline(text) {
  return text
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1');
}

function buildToc(source) {
  const entries = [];
  for (const line of source.split('\n')) {
    if (line.startsWith('## ')) {
      entries.push({
        level: 2,
        text: stripMarkdownInline(line.slice(3).trim()),
      });
    } else if (line.startsWith('### ')) {
      entries.push({
        level: 3,
        text: stripMarkdownInline(line.slice(4).trim()),
      });
    }
  }
  return entries;
}

function drawCoverPage() {
  const top = 72;
  const panelW = pageWidth();

  doc.roundedRect(contentLeft(), 42, panelW, 8, 4)
    .fill(colors.accent);

  doc.fillColor(colors.accent)
    .font('Helvetica-Bold')
    .fontSize(12)
    .text('MODUL PEMBELAJARAN', contentLeft(), top, textWidth());

  doc.moveDown(0.2);
  doc.fillColor(colors.ink)
    .font('Helvetica-Bold')
    .fontSize(27)
    .text('Panduan Pembelajaran CRUD Laravel', contentLeft(), top + 26, textWidth());

  doc.fillColor(colors.muted)
    .font('Helvetica')
    .fontSize(12);

  const introY = top + 96;
  const introOne = 'Project: Manajemen Toko Sederhana';
  const introTwo = 'Fokus pembelajaran: setup project, struktur Laravel, CRUD produk, view Blade, testing, dan latihan lanjutan.';

  doc.text(introOne, contentLeft(), introY, textWidth());
  const introOneHeight = doc.heightOfString(introOne, textWidth());
  const introTwoY = introY + introOneHeight + 8;

  doc.text(introTwo, contentLeft(), introTwoY, textWidth({ lineGap: 3 }));
  const introTwoHeight = doc.heightOfString(introTwo, textWidth({ lineGap: 3 }));

  const panelY = introTwoY + introTwoHeight + 22;
  const panelH = 154;

  doc.roundedRect(contentLeft(), panelY, panelW, panelH, 10)
    .fillAndStroke(colors.accentSoft, '#8ce4d7');

  doc.fillColor(colors.ink)
    .font('Helvetica-Bold')
    .fontSize(13)
    .text('Isi modul', contentLeft() + 18, panelY + 18, { width: panelW - 36 });

  const bullets = [
    'Persiapan environment dan database untuk Laravel',
    'Penjelasan migration, model, route, controller, dan view',
    'Alur create, read, update, dan delete secara utuh',
    'Contoh kode Blade lengkap untuk halaman produk',
    'Testing dasar, troubleshooting, dan latihan mandiri',
  ];

  let y = panelY + 46;
  bullets.forEach((item) => {
    doc.circle(contentLeft() + 24, y + 6, 2.6).fill(colors.accent);
    doc.fillColor(colors.text)
      .font('Helvetica')
      .fontSize(11)
      .text(item, contentLeft() + 36, y, { width: panelW - 54, lineGap: 2 });
    y += 22;
  });

  doc.fillColor(colors.muted)
    .font('Helvetica-Oblique')
    .fontSize(10)
    .text('Modul ini sengaja dibuat sederhana agar peserta fokus pada fondasi CRUD sebelum masuk ke styling atau fitur lanjutan.', contentLeft(), panelY + panelH + 30, textWidth({ lineGap: 3 }));

  doc.addPage();
}

function drawTocPage(entries) {
  doc.fillColor(colors.ink)
    .font('Helvetica-Bold')
    .fontSize(21)
    .text('Daftar Isi', textWidth());

  doc.moveDown(0.4);
  doc.fillColor(colors.muted)
    .font('Helvetica')
    .fontSize(11)
    .text('Gunakan bagian-bagian berikut sebagai panduan mengajar atau belajar mandiri.', textWidth());

  doc.moveDown(0.8);

  entries.forEach((entry) => {
    addPageIfNeeded(22);
    const indent = entry.level === 3 ? 18 : 0;
    const bullet = entry.level === 3 ? '– ' : '';
    doc.fillColor(entry.level === 3 ? colors.text : colors.ink)
      .font(entry.level === 3 ? 'Helvetica' : 'Helvetica-Bold')
      .fontSize(entry.level === 3 ? 10.5 : 11.5)
      .text(`${bullet}${entry.text}`, contentLeft() + indent, doc.y, {
        width: pageWidth() - indent,
        lineGap: 2,
      });
    doc.moveDown(0.18);
  });

  doc.addPage();
}

function drawHeaderFooter(pageNumber, totalPages) {
  if (pageNumber === 1) {
    return;
  }

  const topY = 26;
  const bottomY = doc.page.height - 28;

  doc.save();
  doc.moveTo(contentLeft(), topY)
    .lineTo(contentRight(), topY)
    .strokeColor(colors.borderSoft)
    .lineWidth(1)
    .stroke();

  doc.fillColor(colors.muted)
    .font('Helvetica')
    .fontSize(9)
    .text('Panduan Pembelajaran CRUD Laravel', contentLeft(), topY - 14, {
      width: pageWidth(),
      align: 'left',
    })
    .text(`Halaman ${pageNumber} dari ${totalPages}`, contentLeft(), bottomY, {
      width: pageWidth(),
      align: 'center',
    });
  doc.restore();
}

function renderHeading(level, text) {
  const sizes = { 1: 22, 2: 17, 3: 13 };
  const margins = { 1: 42, 2: 30, 3: 24 };
  const extraHeight = { 1: 54, 2: 44, 3: 30 };
  addPageIfNeeded(extraHeight[level] || 36);

  if (level === 1) {
    doc.moveDown(0.4);
  }

  doc.fillColor(colors.ink)
    .font(level === 3 ? 'Helvetica-Bold' : 'Helvetica-Bold')
    .fontSize(sizes[level] || 12)
    .text(stripMarkdownInline(text), textWidth());

  const lineY = doc.y + 5;
  if (level <= 2) {
    doc.moveTo(contentLeft(), lineY)
      .lineTo(contentRight(), lineY)
      .strokeColor(level === 1 ? '#9edfd6' : colors.borderSoft)
      .lineWidth(level === 1 ? 1.2 : 1)
      .stroke();
    doc.y = lineY + (level === 1 ? 10 : 8);
  } else {
    doc.y += 3;
  }

  doc.moveDown(margins[level] / 60);
}

function renderParagraph(text) {
  addPageIfNeeded(28);
  doc.fillColor(colors.text)
    .font('Helvetica')
    .fontSize(11)
    .text(stripMarkdownInline(text), {
      ...textWidth(),
      lineGap: 3,
      paragraphGap: 0,
    });
  doc.moveDown(0.55);
}

function renderList(items, ordered = false) {
  items.forEach((item, index) => {
    addPageIfNeeded(26);
    const marker = ordered ? `${index + 1}.` : '•';
    const markerX = contentLeft();
    const textX = contentLeft() + 18;
    const currentY = doc.y;

    doc.fillColor(colors.accent)
      .font('Helvetica-Bold')
      .fontSize(10.5)
      .text(marker, markerX, currentY + 1, { width: 14 });

    doc.fillColor(colors.text)
      .font('Helvetica')
      .fontSize(11)
      .text(stripMarkdownInline(item), textX, currentY, {
        width: pageWidth() - 18,
        lineGap: 3,
      });

    doc.moveDown(0.15);
  });
  doc.moveDown(0.45);
}

function drawCodeHeader(x, y, width, label) {
  doc.roundedRect(x, y, width, 24, 6)
    .fillAndStroke('#e2e8f0', colors.codeBorder);
  doc.fillColor('#334155')
    .font('Helvetica-Bold')
    .fontSize(9)
    .text(label, x + 10, y + 7, { width: width - 20 });
}

function renderCodeBlock(lines, language = '') {
  if (!lines.length) return;

  const blockX = contentLeft();
  const blockWidth = pageWidth();
  const headerHeight = 24;
  const paddingX = 10;
  const paddingY = 10;
  const fontSize = 8.8;
  const lineGap = 2;
  const lineHeight = fontSize + lineGap + 1;
  const label = language ? `Contoh kode (${language})` : 'Contoh kode';

  doc.font('Courier').fontSize(fontSize);

  const wrappedLines = [];
  for (const originalLine of lines) {
    const cleanLine = originalLine.length ? originalLine : ' ';
    const segments = doc.heightOfString(cleanLine, {
      width: blockWidth - (paddingX * 2),
      lineGap,
    });
    const estimatedRows = Math.max(1, Math.ceil(segments / lineHeight));

    if (estimatedRows === 1) {
      wrappedLines.push(cleanLine);
      continue;
    }

    let buffer = '';
    for (const char of cleanLine) {
      const trial = buffer + char;
      const trialWidth = doc.widthOfString(trial);
      if (trialWidth > blockWidth - (paddingX * 2) - 6) {
        wrappedLines.push(buffer);
        buffer = char;
      } else {
        buffer = trial;
      }
    }
    wrappedLines.push(buffer || ' ');
  }

  let index = 0;
  while (index < wrappedLines.length) {
    const availableHeight = contentBottom() - doc.y - 12;
    const bodyHeight = availableHeight - headerHeight - (paddingY * 2);
    const linesPerPage = Math.max(3, Math.floor(bodyHeight / lineHeight));
    const chunk = wrappedLines.slice(index, index + linesPerPage);
    const chunkHeight = headerHeight + (paddingY * 2) + (chunk.length * lineHeight);

    addPageIfNeeded(chunkHeight + 12);

    const y = doc.y;
    drawCodeHeader(blockX, y, blockWidth, index === 0 ? label : `${label} (lanjutan)`);
    doc.roundedRect(blockX, y + headerHeight - 2, blockWidth, chunkHeight - headerHeight + 2, 6)
      .fillAndStroke(colors.codeBg, colors.codeBorder);

    doc.fillColor('#0f172a')
      .font('Courier')
      .fontSize(fontSize);

    chunk.forEach((line, lineIndex) => {
      doc.text(line, blockX + paddingX, y + headerHeight + paddingY + (lineIndex * lineHeight), {
        width: blockWidth - (paddingX * 2),
        lineGap,
      });
    });

    doc.y = y + chunkHeight + 12;
    index += chunk.length;
  }
}

function renderCallout(text) {
  const x = contentLeft();
  const width = pageWidth();
  const boxPadding = 12;
  const height = doc.heightOfString(stripMarkdownInline(text), {
    width: width - 28,
    lineGap: 3,
  }) + 24;

  addPageIfNeeded(height + 12);

  const y = doc.y;
  doc.roundedRect(x, y, width, height, 8)
    .fillAndStroke(colors.panel, colors.borderSoft);

  doc.rect(x, y, 5, height)
    .fill(colors.accent);

  doc.fillColor(colors.text)
    .font('Helvetica')
    .fontSize(10.8)
    .text(stripMarkdownInline(text), x + boxPadding + 6, y + boxPadding, {
      width: width - 30,
      lineGap: 3,
    });

  doc.y = y + height + 12;
}

function renderMarkdown(source) {
  const lines = source.split('\n');
  let paragraph = [];
  let bullets = [];
  let numbers = [];
  let inCode = false;
  let codeLines = [];
  let codeLanguage = '';

  function flushParagraph() {
    if (!paragraph.length) return;
    const text = paragraph.join(' ');
    if (
      text.startsWith('Penjelasan:') ||
      text.startsWith('Yang perlu dipahami peserta:') ||
      text.startsWith('Hal penting yang perlu dijelaskan ke peserta:') ||
      text.startsWith('Pelajaran yang bisa ditekankan:') ||
      text.startsWith('Manfaat halaman detail:') ||
      text.startsWith('Tambahan konsep yang bisa dipelajari:') ||
      text.startsWith('Contoh manfaat penjelasan testing untuk peserta:')
    ) {
      renderCallout(text);
    } else {
      renderParagraph(text);
    }
    paragraph = [];
  }

  function flushLists() {
    if (bullets.length) {
      renderList(bullets, false);
      bullets = [];
    }
    if (numbers.length) {
      renderList(numbers, true);
      numbers = [];
    }
  }

  function flushCode() {
    if (!codeLines.length) return;
    renderCodeBlock(codeLines, codeLanguage);
    codeLines = [];
    codeLanguage = '';
  }

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();

    if (line.startsWith('```')) {
      flushParagraph();
      flushLists();
      if (inCode) {
        flushCode();
        inCode = false;
      } else {
        inCode = true;
        codeLanguage = line.replace(/```/, '').trim();
      }
      continue;
    }

    if (inCode) {
      codeLines.push(rawLine);
      continue;
    }

    if (!line.trim()) {
      flushParagraph();
      flushLists();
      continue;
    }

    if (line.startsWith('# ')) {
      flushParagraph();
      flushLists();
      renderHeading(1, line.slice(2));
      continue;
    }

    if (line.startsWith('## ')) {
      flushParagraph();
      flushLists();
      renderHeading(2, line.slice(3));
      continue;
    }

    if (line.startsWith('### ')) {
      flushParagraph();
      flushLists();
      renderHeading(3, line.slice(4));
      continue;
    }

    if (line.startsWith('- ')) {
      flushParagraph();
      numbers = [];
      bullets.push(line.slice(2));
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      flushParagraph();
      bullets = [];
      numbers.push(line.replace(/^\d+\.\s/, ''));
      continue;
    }

    paragraph.push(line);
  }

  flushParagraph();
  flushLists();
  flushCode();
}

drawCoverPage();
drawTocPage(buildToc(markdown));
renderMarkdown(markdown);

const range = doc.bufferedPageRange();
for (let i = range.start; i < range.start + range.count; i += 1) {
  doc.switchToPage(i);
  drawHeaderFooter(i + 1, range.count);
}

doc.end();
console.log(outputPath);
