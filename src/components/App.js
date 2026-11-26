import React from 'react';
import {
  BrowserRouter as Router,
  Switch,
  Route
} from 'react-router-dom';
import { getAppPath } from '@jotforminc/router-bridge';
import LandingPage from './Pages/LandingPage';
import '../styles/index.scss';
import Header from './Layouts/Header';
import Footer from './Layouts/Footer';

const App = () => (
  <>
    <Router basename={getAppPath()}>
      <header className='max-w-full w-full h-full top-0 sticky for-index flex justify-center items-center'>
        <Header className='max-width' />
      </header>
      <main className=''>
        <Switch>
          <Route exact path='/' component={LandingPage} />
        </Switch>
      </main>
      <footer>
        <Footer />
      </footer>
    </Router>
  </>
);

export default App;
