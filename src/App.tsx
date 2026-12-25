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
} from './pages/ServicesPages';
import { TaxPage } from './pages/TaxPage';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="tax" element={<TaxPage />} />
        <Route path="services/registration" element={<RegistrationPage />} />
        <Route path="services/filing" element={<FilingPage />} />
        <Route
          path="services/financial-services"
          element={<FinancialServicesPage />}
        />
        <Route path="documents/:slug" element={<DocumentPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
