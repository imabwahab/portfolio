// The five brand colours of the active scheme, cycled per project/service/etc.
// They are CSS variables, so switching the colour scheme recolours everything.
const slots = ["accent", "sky", "peach", "c4", "c5"];

export const accentFor = (index) => `var(--${slots[index % slots.length]})`;
/** Readable text colour on top of accentFor(index). */
export const inkFor = (index) => `var(--on-${slots[index % slots.length]})`;
/** A translucent tint of the slot colour (works with CSS variables). */
export const tintFor = (index, percent) => `color-mix(in srgb, ${accentFor(index)} ${percent}%, transparent)`;
