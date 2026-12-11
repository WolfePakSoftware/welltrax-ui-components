import '@testing-library/jest-dom/extend-expect';
import { Icons } from '@blueprintjs/icons';
import React from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { UIRoles } from './components/theme';

Icons.loadAll();

const uiRolesContainer = document.createElement('div');
document.body.appendChild(uiRolesContainer);
flushSync(() =>
  createRoot(uiRolesContainer).render(React.createElement(UIRoles))
);

global.window.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  disconnect: jest.fn(),
  unobserve: jest.fn()
}));
