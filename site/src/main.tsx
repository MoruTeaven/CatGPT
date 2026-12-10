import { createRoot } from 'react-dom/client';
import { AuiChat, installDomPrimitives } from '@moruteaven/catgpt-ui-dom';

installDomPrimitives();

const container = document.getElementById('root');
if (!container) throw new Error('缺少 #root 挂载点');

createRoot(container).render(<AuiChat language={navigator.language || 'zh-CN'} />);
