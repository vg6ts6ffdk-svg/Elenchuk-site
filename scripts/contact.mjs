// The same expression is used by HTML pattern (Unicode sets) and the API.
export const contactPattern = String.raw`(?:[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+|\+?(?:[\s\(\)\-]*[0-9]){10,15}|(?:@|(?:https:\/\/)?t\.me\/)[A-Za-z][A-Za-z0-9_]{4,31})`;
const contact = new RegExp('^' + contactPattern + '$', 'u');
export const validContact = value => typeof value === 'string' && contact.test(value.trim());
