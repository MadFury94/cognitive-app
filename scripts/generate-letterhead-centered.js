/**
 * Cogniskills — letterhead.docx
 * Design 2 updated:
 *   - Logo left-aligned (not centered)
 *   - "CogniSkills Learning Enhancement Center" left-aligned below logo
 *   - Address line left-aligned
 *   - Everything pulled tight to the top bar (reduced spacing)
 *   - Smaller page margins
 *
 * Run: node scripts/generate-letterhead-centered.js
 * Output: public/letterhead.docx
 */

const {
  Document, Packer, Paragraph, TextRun, ImageRun,
  Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, Footer,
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
  top:    { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  left:   { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  right:  { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
};

// ─── Logo ─────────────────────────────────────────────────────────────────────
const logoData = fs.readFileSync(
  path.join(__dirname, '..', 'public',
    'COGNISKILLS-BRANDING', 'COGNISKILLS', 'LOGO-TRANSPARENT-LIGHT-BG.png')
);

// ─── Top purple bar ───────────────────────────────────────────────────────────
const topBar = new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  layout: TableLayoutType.FIXED,
  borders: {
    top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    insideH: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    insideV: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  },
  rows: [
    // Purple bar
    new TableRow({
      height: { value: mm(3.5), rule: HeightRule.EXACT },
      children: [
        new TableCell({
          shading: { type: ShadingType.CLEAR, fill: PURPLE },
          borders: noBorder,
          children: [new Paragraph({ children: [] })],
        }),
      ],
    }),
    // Thin gold line
    new TableRow({
      height: { value: mm(0.8), rule: HeightRule.EXACT },
      children: [
        new TableCell({
          shading: { type: ShadingType.CLEAR, fill: GOLD },
          borders: noBorder,
          children: [new Paragraph({ children: [] })],
        }),
      ],
    }),
  ],
});

// ─── Header: logo left, all text left-aligned ─────────────────────────────────
const header = [
  // Logo — left aligned
  new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { before: mm(2), after: 0, line: 240 },
    children: [
      new ImageRun({
        data: logoData,
        transformation: { width: 70, height: 70 },
        type: 'png',
      }),
    ],
  }),

  // Org name — left, bold, purple
  new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { before: 60, after: 0, line: 240 },
    children: [
      new TextRun({
        text: 'CogniSkills Learning Enhancement Center',
        font: 'Segoe UI',
        size: pt(15),
        bold: true,
        color: PURPLE,
      }),
    ],
  }),

  // Address — left, grey
  new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { before: 30, after: 0, line: 240 },
    children: [
      new TextRun({
        text: '25, Oladimeji Alo Street, Lekki Phase 1',
        font: 'Segoe UI',
        size: pt(9),
        color: SOFT,
      }),
    ],
  }),

  // Contact line — left
  new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { before: 20, after: 0, line: 240 },
    children: [
      new TextRun({ text: '0803 858 6878', font: 'Segoe UI', size: pt(9), color: PURPLE, bold: true }),
      new TextRun({ text: '   ·   ', font: 'Segoe UI', size: pt(9), color: GOLD }),
      new TextRun({ text: '0901 181 1088', font: 'Segoe UI', size: pt(9), color: PURPLE, bold: true }),
      new TextRun({ text: '   ·   ', font: 'Segoe UI', size: pt(9), color: GOLD }),
      new TextRun({ text: 'cogniskills@gmail.com', font: 'Segoe UI', size: pt(9), color: SOFT }),
    ],
  }),

  // Gold divider — tight spacing
  new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { before: mm(3), after: mm(4), line: 240 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 8, color: GOLD },
    },
    children: [],
  }),
];

// ─── Body placeholder ─────────────────────────────────────────────────────────
const body = Array.from({ length: 30 }, () =>
  new Paragraph({ spacing: { before: 0, after: 0, line: 360 }, children: [] })
);

// ─── Footer ───────────────────────────────────────────────────────────────────
const docFooter = new Footer({
  children: [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 0, line: 240 },
      border: { top: { style: BorderStyle.SINGLE, size: 4, color: GOLD } },
      children: [],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 60, after: 0, line: 240 },
      children: [
        new TextRun({
          text: 'CogniSkills Learning Enhancement Center  ·  Lagos, Nigeria  ·  cogniskills@gmail.com  ·  cogniskillsleh.com',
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
        // Reduced margins — tight top so header sits close to the bar
        margin: {
          top:    mm(6),
          bottom: mm(12),
          left:   mm(16),
          right:  mm(16),
        },
      },
    },
    footers: { default: docFooter },
    children: [
      topBar,
      ...header,
      ...body,
    ],
  }],
});

// ─── Write ────────────────────────────────────────────────────────────────────
const out = path.join(__dirname, '..', 'public', 'letterhead.docx');
Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(out, buf);
  console.log(`✓ ${out}  (${(buf.length / 1024).toFixed(1)} KB)`);
}).catch(err => {
  console.error('✗', err.message);
  process.exit(1);
});
