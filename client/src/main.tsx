import './index.css';
import App from './App';
import {history} from "./shared/history";
import {Router} from "react-router-dom";
import Modal from 'react-modal';
import { createRoot } from 'react-dom/client';

Modal.setAppElement('#root');
const domNode: any = document.getElementById('root');
const root = createRoot(domNode);

root.render(
    <Router history={history}>
        <App />
    </Router>
);
