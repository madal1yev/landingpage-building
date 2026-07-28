import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Loader from '../components/Loader';
import ErrorBoundary from '../components/ErrorBoundary';

const Home = lazy(() => import('../pages/Home'));
const About = lazy(() => import('../pages/About'));
const Services = lazy(() => import('../pages/Services'));
const Construction = lazy(() => import('../pages/Construction'));
const RealEstate = lazy(() => import('../pages/RealEstate'));
const Marketing = lazy(() => import('../pages/Marketing'));
const Projects = lazy(() => import('../pages/Projects'));
const Portfolio = lazy(() => import('../pages/Portfolio'));
const Testimonials = lazy(() => import('../pages/Testimonials'));
const FAQ = lazy(() => import('../pages/FAQ'));
const Contact = lazy(() => import('../pages/Contact'));
const NotFound = lazy(() => import('../pages/NotFound'));

const SuspenseWrapper = ({ children }) => (
  <Suspense fallback={<Loader />}>
    <ErrorBoundary>
      {children}
    </ErrorBoundary>
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <SuspenseWrapper><Home /></SuspenseWrapper> },
      { path: 'about', element: <SuspenseWrapper><About /></SuspenseWrapper> },
      { path: 'services', element: <SuspenseWrapper><Services /></SuspenseWrapper> },
      { path: 'construction', element: <SuspenseWrapper><Construction /></SuspenseWrapper> },
      { path: 'real-estate', element: <SuspenseWrapper><RealEstate /></SuspenseWrapper> },
      { path: 'marketing', element: <SuspenseWrapper><Marketing /></SuspenseWrapper> },
      { path: 'projects', element: <SuspenseWrapper><Projects /></SuspenseWrapper> },
      { path: 'portfolio', element: <SuspenseWrapper><Portfolio /></SuspenseWrapper> },
      { path: 'testimonials', element: <SuspenseWrapper><Testimonials /></SuspenseWrapper> },
      { path: 'faq', element: <SuspenseWrapper><FAQ /></SuspenseWrapper> },
      { path: 'contact', element: <SuspenseWrapper><Contact /></SuspenseWrapper> },
      { path: '*', element: <SuspenseWrapper><NotFound /></SuspenseWrapper> },
    ],
  },
]);
