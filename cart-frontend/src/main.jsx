import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './app/store'; // Named import matches the export token
import AppRouter    from './routes/AppRouter';   // NEW
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        {/* Line 10: Ensure store is passed cleanly as an object variable reference */}
        <Provider store={store}>
            <AppRouter />
        </Provider>
    </React.StrictMode>
);