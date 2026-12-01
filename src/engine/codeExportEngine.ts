import {
  buildAndroidXml,
  buildFlutterCode,
  buildSvgGradient,
  buildTailwindCss,
} from './gradientEngine';
import type {
  ButtonState,
  GlassmorphismState,
  GradientState,
  NeumorphismState,
  ShadowLayer,
  TextGradientState,
  ToolMode,
} from '../types';

export interface CodeSnippets {
  css: string;
  tailwind: string;
  react: string;
  svg: string;
  flutter: string;
  android: string;
}

export function buildCodeSnippets(params: {
  mode: ToolMode;
  gradient: GradientState;
  gradientCss: string;
  glass: GlassmorphismState;
  neu: NeumorphismState;
  shadows: ShadowLayer[];
  btn: ButtonState;
  textGrad: TextGradientState;
}): CodeSnippets {
  const { mode, gradient, gradientCss, glass, neu, shadows, btn, textGrad } = params;

  const base: CodeSnippets = {
    css: `background: ${gradientCss};`,
    tailwind: buildTailwindCss(gradient),
    react: `style={{ background: '${gradientCss}' }}`,
    svg: buildSvgGradient(gradient),
    flutter: buildFlutterCode(gradient),
    android: buildAndroidXml(gradient),
  };

  if (mode === 'glassmorphism') {
    const alpha = (glass.opacity / 100).toFixed(2);
    const shadowLine = glass.hasShadow ? '\nbox-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);' : '';
    return {
      ...base,
      css: `background: rgba(255, 255, 255, ${alpha});\nbackdrop-filter: blur(${glass.blur}px);\n-webkit-backdrop-filter: blur(${glass.blur}px);\nborder: ${glass.borderWidth}px solid ${glass.borderColor};\nborder-radius: ${glass.borderRadius}px;${shadowLine}`,
      tailwind: `backdrop-blur-[${glass.blur}px] bg-white/[${alpha}] border border-white/20 rounded-[${glass.borderRadius}px]${glass.hasShadow ? ' shadow-lg' : ''}`,
      react: `style={{\n  backgroundColor: 'rgba(255, 255, 255, ${alpha})',\n  backdropFilter: 'blur(${glass.blur}px)',\n  WebkitBackdropFilter: 'blur(${glass.blur}px)',\n  border: '${glass.borderWidth}px solid ${glass.borderColor}',\n  borderRadius: '${glass.borderRadius}px'\n}}`,
    };
  }

  if (mode === 'neumorphism') {
    const neuOffset = neu.distance;
    const neuBlur = neu.blur;
    const shadowVal =
      neu.shape === 'pressed'
        ? `inset ${neuOffset}px ${neuOffset}px ${neuBlur}px rgba(0,0,0,0.6), inset -${neuOffset}px -${neuOffset}px ${neuBlur}px rgba(255,255,255,0.06)`
        : `${neuOffset}px ${neuOffset}px ${neuBlur}px rgba(0,0,0,0.6), -${neuOffset}px -${neuOffset}px ${neuBlur}px rgba(255,255,255,0.05)`;
    return {
      ...base,
      css: `background: ${neu.baseColor};\nborder-radius: ${neu.radius}px;\nbox-shadow: ${shadowVal};`,
      tailwind: `bg-[${neu.baseColor}] rounded-[${neu.radius}px] shadow-[${shadowVal.replace(/\s+/g, '_')}]`,
      react: `style={{\n  background: '${neu.baseColor}',\n  borderRadius: '${neu.radius}px',\n  boxShadow: '${shadowVal}'\n}}`,
    };
  }

  if (mode === 'shadow') {
    const shadowStr = shadows
      .map((s) => `${s.inset ? 'inset ' : ''}${s.x}px ${s.y}px ${s.blur}px ${s.spread}px ${s.color}`)
      .join(', ');
    return {
      ...base,
      css: `box-shadow: ${shadowStr};`,
      tailwind: `shadow-[${shadowStr.replace(/\s+/g, '_')}]`,
      react: `style={{ boxShadow: '${shadowStr}' }}`,
    };
  }

  if (mode === 'button') {
    return {
      ...base,
      css: `background: linear-gradient(${btn.gradientAngle}deg, ${btn.colorStart}, ${btn.colorEnd});\ncolor: ${btn.textColor};\npadding: ${btn.paddingY}px ${btn.paddingX}px;\nborder-radius: ${btn.borderRadius}px;\nfont-size: ${btn.fontSize}px;\nborder: 1px solid rgba(255, 255, 255, 0.15);\ncursor: pointer;\ntransition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);`,
      tailwind: `bg-[linear-gradient(${btn.gradientAngle}deg,${btn.colorStart},${btn.colorEnd})] text-[${btn.textColor}] px-[${btn.paddingX}px] py-[${btn.paddingY}px] rounded-[${btn.borderRadius}px] text-[${btn.fontSize}px] font-semibold transition-all hover:scale-105`,
      react: `style={{\n  background: 'linear-gradient(${btn.gradientAngle}deg, ${btn.colorStart}, ${btn.colorEnd})',\n  color: '${btn.textColor}',\n  padding: '${btn.paddingY}px ${btn.paddingX}px',\n  borderRadius: '${btn.borderRadius}px',\n  fontSize: '${btn.fontSize}px'\n}}`,
    };
  }

  if (mode === 'text') {
    return {
      ...base,
      css: `background-image: linear-gradient(${textGrad.angle}deg, ${textGrad.colorStart}, ${textGrad.colorMiddle}, ${textGrad.colorEnd});\n-webkit-background-clip: text;\n-webkit-text-fill-color: transparent;\nfont-size: ${textGrad.fontSize}px;\nfont-weight: ${textGrad.fontWeight};`,
      tailwind: `bg-[linear-gradient(${textGrad.angle}deg,${textGrad.colorStart},${textGrad.colorMiddle},${textGrad.colorEnd})] bg-clip-text text-transparent text-[${textGrad.fontSize}px] font-[${textGrad.fontWeight}]`,
      react: `style={{\n  backgroundImage: 'linear-gradient(${textGrad.angle}deg, ${textGrad.colorStart}, ${textGrad.colorMiddle}, ${textGrad.colorEnd})',\n  WebkitBackgroundClip: 'text',\n  WebkitTextFillColor: 'transparent',\n  fontSize: '${textGrad.fontSize}px',\n  fontWeight: ${textGrad.fontWeight}\n}}`,
    };
  }

  return base;
}
