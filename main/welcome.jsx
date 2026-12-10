import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import WelcomePage from './WelcomePage.jsx';

const root = createRoot(document.getElementById('root'));
flushSync(() => root.render(<WelcomePage />));
