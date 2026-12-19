import { defaultProductNameColor, productNameSegments } from '../data/productNameColors.js';

// Renders a product name in its brand-label colours (e.g. "Sitapil" magenta + "D" orange).
export default function ProductName({ name }) {
  const segments = productNameSegments[name];
  if (!segments) {
    return <span style={{ color: defaultProductNameColor }}>{name}</span>;
  }
  return (
    <>
      {segments.map(([text, color], index) => (
        <span key={`${text}-${index}`} style={{ color }}>
          {text}
        </span>
      ))}
    </>
  );
}
