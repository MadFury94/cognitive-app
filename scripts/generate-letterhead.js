/**
 * Cogniskills — Letterhead DOCX (Design 1, no dividers)
 * Run: node scripts/generate-letterhead.js
 * Output: public/letter-head cognigym.docx
 *
 * Layout:
 *   [logo + name left]   [contact right]   ← no vertical line between
 *   [body space]                            ← no horizontal rule under header
 *   [footer]
 */

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  ImageRun, WidthType, BorderStyle, AlignmentType, Footer,
  ShadingType, convertMillimetersToTwip, HeightRule,
  TableLayoutType, VerticalAlign, PageOrientation,
} = require('docx');

const fs   = require('fs');
const path = require('path');

const mm = convertMillimetersToTwip;
const pt = n => n * 2;

const PURPLE = '320070';
const GOLD   = 'C8973A';
const SOFT   = '9CA3AF';
const MID    = '4B5563';

const noBorder = {
  top:    { style: BorderStyle.NONE, size: 0, color: 'auto' },
  bottom: { style: BorderStyle.NONE, size: 0, color: 'auto' },
  left:   { style: BorderStyle.NONE, size: 0, color: 'auto' },
  right:  { style: BorderStyle.NONE, size: 0, color: 'auto' },
};

// ─── Logo ─────────────────────────────────────────────────────────────────────
const logoData = fs.readFileSync(
  path.join(__dirname, '..', 'public',
    'COGNISKILLS-BRANDING', 'COGNISKILLS', 'LOGO-TRANSPARENT-LIGHT-BG.png')
);

// ─── Header table: logo+name left, contact right, NO borders anywhere ─────────
const headerTable = new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  layout: TableLayoutType.FIXED,
  borders: {
    top:     { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    bottom:  { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    left:    { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    right:   { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    insideH: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    insideV: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  },
  rows: [
    new TableRow({
      children: [
        // LEFT: logo + org name + tagline
        new TableCell({
          width: { size: 50, type: WidthType.PERCENTAGE },
          borders: noBorder,
          verticalAlign: VerticalAlign.CENTER,
          margins: { top: mm(5), bottom: mm(5), left: mm(0), right: mm(4) },
          children: [
            new Paragraph({
              children: [
                new ImageRun({
                  data: logoData,
                  transformation: { width: 72, height: 72 },
                  type: 'png',
                }),
              ],
            }),
            new Paragraph({
              spacing: { before: 60, after: 0, line: 240 },
              children: [
                new TextRun({
                  text: 'Cogniskills',
                  font: 'Segoe UI',
                  size: pt(16),
                  bold: true,
                  color: PURPLE,
                }),
              ],
            }),
            new Paragraph({
              spacing: { before: 20, after: 0, line: 240 },
              children: [
                new TextRun({
                  text: 'Learning Enhancement Center',
                  font: 'Segoe UI',
                  size: pt(8),
                  color: GOLD,
                  allCaps: true,
                  characterSpacing: 120,
                }),
              ],
            }),
            new Paragraph({
              spacing: { before: 16, after: 0, line: 240 },
              children: [
                new TextRun({
                  text: 'We train the brain, not just the subject.',
                  font: 'Segoe UI',
                  size: pt(8.5),
                  color: SOFT,
                  italics: true,
                }),
              ],
            }),
          ],
        }),

        // RIGHT: contact details
        new TableCell({
          width: { size: 50, type: WidthType.PERCENTAGE },
          borders: noBorder,
          verticalAlign: VerticalAlign.CENTER,
          margins: { top: mm(5), bottom: mm(5), left: mm(4), right: mm(0) },
          children: [
            ...[
              { text: '25 Oladimeji Alo Street, Lekki Phase 1, Lagos', color: SOFT, bold: false },
              { text: '0803 858 6878  ·  0901 181 1088',               color: PURPLE, bold: true  },
              { text: 'cogniskills@gmail.com',                          color: PURPLE, bold: false },
              { text: 'www.cogniskillsleh.com',                         color: SOFT,   bold: false },
            ].map(({ text, color, bold }) =>
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                spacing: { before: 0, after: 0, line: 300 },
                children: [
                  new TextRun({
                    text,
                    font: 'Segoe UI',
                    size: pt(9),
                    color,
                    bold,
                  }),
                ],
              })
            ),
          ],
        }),
      ],
    }),
  ],
});


const body = Array.from({ length: 28 }, () =>
  new Paragraph({ spacing: { before: 0, after: 0, line: 360 }, children: [] })
);

// ─── Footer ───────────────────────────────────────────────────────────────────
const docFooter = new Footer({
  children: [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 60, after: 0, line: 240 },
      border: { top: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' } },
      children: [
        new TextRun({
          text: 'Cogniskills Learning Enhancement Center  ·  Lagos, Nigeria  ·  cogniskills@gmail.com  ·  cogniskillsleh.com',
          font: 'Segoe UI',
          size: pt(7.5),
          color: SOFT,
        }),
      ],
    }),
  ],
});

// ─── Document ─────────────────────────────────────────────────────────────────
const doc = new Document({
  sections: [{
    properties: {
      page: {
        size: { orientation: PageOrientation.PORTRAIT },
        margin: { top: mm(14), bottom: mm(16), left: mm(20), right: mm(20) },
      },
    },
    footers: { default: docFooter },
    children: [
      headerTable,
      ...body,
    ],
  }],
});

// ─── Write ────────────────────────────────────────────────────────────────────
const out = path.join(__dirname, '..', 'public', 'letter-head cognigym.docx');
Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(out, buf);
  console.log(`✓ ${out}  (${(buf.length / 1024).toFixed(1)} KB)`);
}).catch(err => {
  console.error('✗', err.message);
  process.exit(1);
});
