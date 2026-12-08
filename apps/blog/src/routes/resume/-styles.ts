import { css } from 'styled-system/css';

export const printPageStyle = css({
  maxWidth: { tablet: '76.8rem', desktop: '96rem' },
  paddingBlock: { base: '4.8rem 6.4rem', tablet: '6.4rem 8rem' },
  wordBreak: 'keep-all',
  overflowWrap: 'anywhere',
  '& h1, & h2, & h4': { textWrap: 'balance' },
  '& strong': {
    display: 'inline-block',
    maxWidth: '100%',
    fontWeight: 'bold',
    backgroundImage:
      'linear-gradient(transparent 65%, color-mix(in srgb, var(--colors-primary) 24%, transparent) 65%)',
  },
  '& h1': {
    fontSize: 'clamp(3.6rem, 6vw, 6rem)',
    letterSpacing: '-0.055em',
  },
  _print: {
    width: 'auto',
    maxWidth: 'none',
    padding: 0,
    fontSize: '10pt',
    lineHeight: 1.45,
    '& h1': { fontSize: '21pt', marginBottom: '2mm' },
    '& h2': { fontSize: '15pt', marginBottom: '2mm' },
    '& h3': { fontSize: '11.5pt' },
    '& h4': { fontSize: '10.5pt' },
    '& p, & li span': { fontSize: '10pt', lineHeight: 1.45 },
  },
});

export const sectionStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.2rem',
  _print: {
    display: 'block',
  },
});

export const profileHeadingStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.4rem',
  _print: { gap: 0, marginBottom: '2mm' },
});

export const profileHeadlineStyle = css({
  color: 'textSecondary',
  fontSize: { base: '1.8rem', tablet: '2.4rem' },
  fontWeight: 'medium',
  lineHeight: '1.4',
  letterSpacing: '-0.02em',
});

export const profileSectionStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.8rem',
  _print: {
    marginBottom: '2mm',
    gap: '1mm',
    breakInside: 'avoid',
  },
});

export const profileItemStyle = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.6rem',
});

export const linkStyle = css({
  color: 'primary',
  textDecoration: 'underline',
  textUnderlineOffset: '0.2em',
  _hover: { color: 'primary.dark' },
});

export const githubListStyle = css({
  display: 'flex',
  gap: '1.2rem',
  flexWrap: 'wrap',
});

export const experienceCardStyle = css({
  marginBottom: { base: '2rem', tablet: '3rem' },
  _print: {
    marginBottom: '4mm',
  },
});

export const timelineWrapperStyle = css({
  _print: {
    zoom: 0.85,
    printColorAdjust: 'exact',
    breakInside: 'avoid',
  },
});

export const printHiddenStyle = css({ _print: { display: 'none' } });

export const projectCardStyle = css({
  paddingBlock: { base: '1.2rem', tablet: '1.6rem' },
  borderTop: '1px solid var(--colors-border)',
  overflowWrap: 'anywhere',
  _print: {
    paddingBlock: '2.5mm',
    breakInside: 'avoid',
  },
});

export const achievementListStyle = css({
  listStyleType: 'disc',
  paddingLeft: '2rem',
  marginTop: '0.8rem',
});

export const periodStyle = css({
  color: 'textSecondary',
  fontSize: '1.4rem',
  _print: { fontSize: '9pt' },
});

export const dividerStyle = css({
  border: 'none',
  borderTop: '1px solid var(--colors-border)',
  marginBlock: { base: '3.2rem', tablet: '4.8rem' },
  _print: { marginBlock: '4mm' },
});

export const introSummaryWrapperStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.2rem',
  marginTop: '1.6rem',
  _print: { marginTop: 0, gap: '2mm' },
});

export const introSummaryStyle = css({
  maxWidth: '68ch',
  textWrap: 'pretty',
  lineHeight: '1.8',
});

export const experienceCardWrapperStyle = css({
  marginTop: '2.4rem',
  scrollMarginTop: '8rem',
  _print: { marginTop: '4mm' },
});

export const descriptionStyle = css({
  marginTop: '0.8rem',
  color: 'textSecondary',
});

export const projectsWrapperStyle = css({
  marginTop: '2rem',
  _print: { marginTop: '3mm' },
});

export const projectTitleStyle = css({
  fontWeight: 'bold',
});

export const projectDescriptionStyle = css({
  maxWidth: '74ch',
  lineHeight: '1.75',
  textWrap: 'pretty',
  marginTop: '0.8rem',
});

export const skillsWrapperStyle = css({
  marginTop: '1.6rem',
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.8rem',
  _print: {
    breakInside: 'avoid',
    marginTop: 0,
    alignItems: 'center',
    gap: '1mm 1.5mm',
    '& > span': {
      padding: '0.5mm 1.5mm',
      fontSize: '9pt',
      lineHeight: 1.2,
    },
  },
});

export const educationCardStyle = css({
  padding: '1.6rem',
  borderRadius: '0.8rem',
  backgroundColor: 'surfaceHover',
  marginBottom: '1.2rem',
  _print: {
    padding: '2.5mm 3mm',
    marginBottom: '2mm',
    backgroundColor: 'surfaceHover',
    breakInside: 'avoid',
  },
});

export const educationInfoStyle = css({
  marginTop: '0.4rem',
  color: 'textSecondary',
});

export const certificationCardStyle = css({
  padding: '1.6rem',
  borderRadius: '0.8rem',
  backgroundColor: 'surfaceHover',
  marginBottom: '1.2rem',
  _print: {
    padding: '2.5mm 3mm',
    marginBottom: '2mm',
    backgroundColor: 'surfaceHover',
    breakInside: 'avoid',
  },
});

export const certificationInfoStyle = css({
  marginTop: '0.4rem',
  color: 'textSecondary',
});

export const othersListStyle = css({
  marginTop: '1.6rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.2rem',
});
