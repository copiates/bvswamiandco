import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AboutPage } from './pages/AboutPage';
import { DocumentPage } from './pages/DocumentPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import {
  FilingPage,
  FinancialServicesPage,
  RegistrationPage,
  ServicesOverviewPage,
} from './pages/ServicesPages';
import { TaxPage } from './pages/TaxPage';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="tax" element={<TaxPage />} />
        <Route path="services">
          <Route index element={<ServicesOverviewPage />} />
          <Route path="registration" element={<RegistrationPage />} />
          <Route path="filing" element={<FilingPage />} />
          <Route path="financial-services" element={<FinancialServicesPage />} />
        </Route>
        <Route path="documents/:slug" element={<DocumentPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
