import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_ITEMS } from '../data/portfolioData';
import { UAE_AND_GCC_UNIVERSITIES, UNIVERSITY_MAJORS } from '../data/universitiesData';
import {
  buildWhatsAppOrderUrl,
  filterMajorsByTrack,
  filterPortfolioItems,
  filterUniversitiesByRegion,
  formatOrderWhatsAppMessage,
  resolveVideoSource,
  validateOrderForm,
} from './whatsapp';

test('validateOrderForm rejects empty required fields without bypassing validation', () => {
  const errorsAr = validateOrderForm(
    {
      studentName: '   ',
      serviceId: '',
      academicLevel: '',
      deadline: '',
      notes: '',
    },
    'ar'
  );

  assert.ok(errorsAr.studentName);
  assert.ok(errorsAr.serviceId);
  assert.ok(errorsAr.academicLevel);
  assert.ok(errorsAr.deadline);
});

test('validateOrderForm passes when required fields are properly populated', () => {
  const errorsEn = validateOrderForm(
    {
      studentName: 'Sarah Al-Harbi',
      university: 'Abu Dhabi University',
      major: 'Mechanical Engineering',
      serviceId: 'engineering',
      academicLevel: 'masters',
      deadline: '2026-12-28',
      notes: 'ANSYS Fluent thermal study',
    },
    'en'
  );

  assert.deepEqual(errorsEn, {});
});

test('buildWhatsAppOrderUrl encodes clean Arabic and English summaries with university and major to +971 50 691 2809', () => {
  const sample = {
    studentName: 'أحمد المنصور',
    university: 'جامعة العين',
    major: 'القانون العام',
    serviceId: 'research' as const,
    academicLevel: 'phd' as const,
    deadline: '2026-12-30',
    notes: 'خطة دكتوراه في القانون الإداري',
  };

  const urlAr = buildWhatsAppOrderUrl(sample, 'ar');
  assert.ok(urlAr.startsWith('https://wa.me/971506912809?text='));
  const decodedAr = decodeURIComponent(urlAr.split('?text=')[1]);
  assert.ok(decodedAr.includes('أحمد المنصور'));
  assert.ok(decodedAr.includes('جامعة العين'));
  assert.ok(decodedAr.includes('القانون العام'));
  assert.ok(decodedAr.includes('دكتوراه'));
  assert.ok(decodedAr.includes('2026-12-30'));

  const msgEn = formatOrderWhatsAppMessage(
    {
      studentName: 'Omar Khalid',
      university: 'Khalifa University',
      major: 'Computer Science & AI',
      serviceId: 'websites',
      academicLevel: 'undergraduate',
      deadline: '2027-01-15',
      notes: 'Responsive capstone portfolio',
    },
    'en'
  );
  assert.ok(msgEn.includes('Omar Khalid'));
  assert.ok(msgEn.includes('Khalifa University'));
  assert.ok(msgEn.includes('Computer Science & AI'));
  assert.ok(msgEn.includes('Student Websites & Digital E-Portfolios'));
  assert.ok(msgEn.includes('Undergraduate'));
  assert.ok(msgEn.includes('2027-01-15'));
});

test('filterPortfolioItems returns all items for "all" and exact category subsets otherwise', () => {
  const all = filterPortfolioItems(PORTFOLIO_ITEMS, 'all');
  assert.equal(all.length, PORTFOLIO_ITEMS.length);

  const eng = filterPortfolioItems(PORTFOLIO_ITEMS, 'engineering');
  assert.ok(eng.length >= 1);
  assert.ok(eng.every((item) => item.category === 'engineering'));

  const res = filterPortfolioItems(PORTFOLIO_ITEMS, 'research');
  assert.ok(res.length >= 4);
  assert.ok(res.every((item) => item.category === 'research'));
  assert.ok(res.some((item) => item.id === 'ajman-social-responsibility-field-report'));

  const redactedIds = [
    'uae-rehabilitation-law-thesis',
    'alain-uae-magazine-booklet',
    'ajman-psy422-field-portfolio',
    'ajman-social-responsibility-field-report',
  ];
  for (const id of redactedIds) {
    const found = PORTFOLIO_ITEMS.find((item) => item.id === id);
    assert.ok(found?.pdfUrl?.startsWith('/portfolio/pdfs/'), `${id} must serve redacted PDF`);
  }

  const graphics = filterPortfolioItems(PORTFOLIO_ITEMS, 'graphics');
  assert.ok(graphics.some((item) => item.id === 'alain-uae-magazine-booklet'));
});

test('filterUniversitiesByRegion and filterMajorsByTrack cover UAE, GCC, practical and theoretical tracks', () => {
  assert.equal(
    filterUniversitiesByRegion(UAE_AND_GCC_UNIVERSITIES, 'all').length,
    UAE_AND_GCC_UNIVERSITIES.length
  );

  const abuDhabi = filterUniversitiesByRegion(UAE_AND_GCC_UNIVERSITIES, 'abu_dhabi');
  assert.ok(abuDhabi.length >= 8);
  assert.ok(abuDhabi.every((u) => u.region === 'abu_dhabi'));

  const dubai = filterUniversitiesByRegion(UAE_AND_GCC_UNIVERSITIES, 'dubai');
  assert.ok(dubai.length >= 8);
  assert.ok(dubai.every((u) => u.region === 'dubai'));

  const gcc = filterUniversitiesByRegion(UAE_AND_GCC_UNIVERSITIES, 'gcc');
  assert.ok(gcc.length >= 5);
  assert.ok(gcc.every((u) => u.region === 'gcc'));

  const practical = filterMajorsByTrack(UNIVERSITY_MAJORS, 'practical');
  const theoretical = filterMajorsByTrack(UNIVERSITY_MAJORS, 'theoretical');
  assert.equal(practical.length, 5);
  assert.equal(theoretical.length, 5);
  assert.equal(practical.length + theoretical.length, UNIVERSITY_MAJORS.length);
});

test('resolveVideoSource supports local MP4, YouTube, and Google Drive URLs safely', () => {
  const local = resolveVideoSource({
    sourceType: 'mp4',
    src: '/videos/zad-demo.mp4',
  });
  assert.deepEqual(local, { mode: 'video', url: '/videos/zad-demo.mp4' });

  const yt = resolveVideoSource({
    sourceType: 'youtube',
    src: 'https://youtu.be/aqz-KE-bpKQ',
  });
  assert.deepEqual(yt, {
    mode: 'iframe',
    url: 'https://www.youtube.com/embed/aqz-KE-bpKQ?rel=0',
  });

  const gdrive = resolveVideoSource({
    sourceType: 'gdrive',
    src: 'https://drive.google.com/file/d/1AbCdEfGhIjKl/view?usp=sharing',
  });
  assert.deepEqual(gdrive, {
    mode: 'iframe',
    url: 'https://drive.google.com/file/d/1AbCdEfGhIjKl/preview',
  });

  const unsafe = resolveVideoSource({
    sourceType: 'mp4',
    src: 'javascript:alert(1)',
  });
  assert.equal(unsafe.mode, 'invalid');
});
