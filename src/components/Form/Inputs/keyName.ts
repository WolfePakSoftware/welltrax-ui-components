import React from 'react';

// The key's name, or '' for an input method's key code 229, as Blueprint's numeric Keys never matched it.
export const keyName = (e: React.KeyboardEvent) =>
  e.keyCode === 229 ? '' : e.key;
