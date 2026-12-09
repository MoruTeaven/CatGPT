import { App } from '@moruteaven/catgpt-core';
import { installDomPrimitives } from '@moruteaven/catgpt-ui-dom';
import { createRoot } from 'react-dom/client';
import { ztoolsAdapter } from './adapter';

installDomPrimitives();

const container = document.getElementById('root');
if (!container) throw new Error('缺少 #root 挂载点');

createRoot(container).render(<App adapter={ztoolsAdapter} />);
