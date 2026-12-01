import test from 'node:test';
import assert from 'node:assert/strict';
import {
  auditContrast,
  autoFixContrast,
  calculateContrastRatio,
  simulateHexColorBlindness,
} from '../src/engine/colorBlindnessEngine';
import {
  buildAndroidXml,
  buildFlutterCode,
  buildGradientCss,
  buildSvgGradient,
  calculateWcagContrast,
} from '../src/engine/gradientEngine';
import { buildCodeSnippets } from '../src/engine/codeExportEngine';
import { buildSwatchFromHex, rgbToOklch } from '../src/engine/harmonyEngine';

test('autoFixContrast finds nearest passing background instead of snapping to #000000', () => {
  const fixed = autoFixContrast('#FFFFFF', '#6366F1', 4.5);
  assert.notEqual(fixed, '#000000');
  const audit = auditContrast('#FFFFFF', fixed);
  assert.ok(audit.ratio >= 4.5, `Expected ratio >= 4.5, got ${audit.ratio}`);
});

test('buildFlutterCode expands 3-char hex and sorts stops', () => {
  const code = buildFlutterCode({
    type: 'linear',
    angle: 135,
    radialShape: 'circle',
    radialPosition: 'center',
    colorSpace: 'oklch',
    stops: [
      { id: '2', color: '#000', position: 100 },
      { id: '1', color: '#fff', position: 0 },
    ],
  });
  assert.match(code, /Color\(0xFFFFFFFF\), Color\(0xFF000000\)/);
  assert.match(code, /stops: \[0\.00, 1\.00\]/);
});

test('buildAndroidXml snaps angle to 45deg increment and sorts stops', () => {
  const xml = buildAndroidXml({
    type: 'linear',
    angle: 100,
    radialShape: 'circle',
    radialPosition: 'center',
    colorSpace: 'oklch',
    stops: [
      { id: '2', color: '#abc', position: 100 },
      { id: '1', color: '#123', position: 0 },
    ],
  });
  assert.match(xml, /android:angle="90"/);
  assert.match(xml, /android:startColor="#112233"/);
  assert.match(xml, /android:endColor="#AABBCC"/);
});

test('buildSvgGradient escapes XML attributes cleanly', () => {
  const svg = buildSvgGradient({
    type: 'linear',
    angle: 90,
    radialShape: 'circle',
    radialPosition: 'center',
    colorSpace: 'oklch',
    stops: [{ id: '1', color: '#ff0000"', position: 0 }],
  });
  assert.ok(!svg.includes('stop-color="#ff0000""'));
  assert.ok(svg.includes('&quot;'));
});

test('calculateWcagContrast never returns NaN on non-hex stop', () => {
  const res = calculateWcagContrast([{ id: '1', color: 'invalid', position: 0 }]);
  assert.ok(Number.isFinite(res.whiteContrast));
  assert.ok(Number.isFinite(res.blackContrast));
});

test('buildCodeSnippets covers neumorphism, glassmorphism, button, and text modes accurately', () => {
  const grad = {
    type: 'linear' as const,
    angle: 135,
    radialShape: 'circle' as const,
    radialPosition: 'center' as const,
    colorSpace: 'oklch' as const,
    stops: [
      { id: '1', color: '#090a0f', position: 0 },
      { id: '2', color: '#94a3b8', position: 100 },
    ],
  };
  const shared = {
    gradient: grad,
    gradientCss: buildGradientCss(grad),
    glass: { blur: 20, opacity: 12, color: '#fff', borderColor: 'rgba(255,255,255,0.15)', borderWidth: 1, borderRadius: 16, hasShadow: true },
    neu: { shape: 'flat' as const, size: 200, radius: 32, distance: 14, blur: 28, baseColor: '#0b0c10' },
    shadows: [{ id: '1', x: 0, y: 16, blur: 32, spread: -8, color: 'rgba(0,0,0,0.6)', inset: false }],
    btn: { text: 'Go', gradientAngle: 135, colorStart: '#18181b', colorEnd: '#27272a', textColor: '#a3e635', borderRadius: 10, paddingY: 12, paddingX: 24, fontSize: 14, hoverEffect: 'shine' as const },
    textGrad: { text: 'Hi', angle: 90, colorStart: '#fff', colorMiddle: '#ccc', colorEnd: '#666', fontSize: 40, fontWeight: 700, hasShadow: false },
  };

  const neuOut = buildCodeSnippets({ ...shared, mode: 'neumorphism' });
  assert.match(neuOut.css, /background: #0b0c10/);
  assert.match(neuOut.css, /box-shadow:/);

  const glassOut = buildCodeSnippets({ ...shared, mode: 'glassmorphism' });
  assert.match(glassOut.tailwind, /bg-white\/\[0\.12\]/);

  const btnOut = buildCodeSnippets({ ...shared, mode: 'button' });
  assert.match(btnOut.tailwind, /text-\[#a3e635\]/);

  const textOut = buildCodeSnippets({ ...shared, mode: 'text' });
  assert.match(textOut.tailwind, /font-\[700\]/);
});

test('harmonyEngine & CVD simulation produce valid outputs', () => {
  const sw = buildSwatchFromHex('#0d6e52', true, '1');
  const oklch = rgbToOklch(sw.rgb);
  assert.ok(oklch.l > 0.4 && oklch.l < 0.6);
  const sim = simulateHexColorBlindness('#0d6e52', 'deuteranopia');
  assert.match(sim, /^#[0-9a-f]{6}$/i);
  assert.ok(calculateContrastRatio({ r: 255, g: 255, b: 255 }, { r: 0, g: 0, b: 0 }) === 21);
});
