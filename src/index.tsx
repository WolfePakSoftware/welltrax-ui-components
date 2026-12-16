import '@blueprintjs/core/lib/css/blueprint.css';
import '@blueprintjs/datetime/lib/css/blueprint-datetime.css';
import { observer } from 'mobx-react';
import React from 'react';
import { createRoot } from 'react-dom/client';

const TestComponent = observer(() => {
  return <>Test Component!!!</>;
});

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(<TestComponent />);
}
