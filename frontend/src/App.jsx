import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PageTransition from './components/layout/PageTransition';
import FloatingActions from './components/layout/FloatingActions';
import EnquiryModal from './components/common/EnquiryModal';
import { EnquiryModalProvider } from './hooks/useEnquiryModal';

// Keep Home eagerly loaded for optimal Homepage LCP
import Home from './pages/Home';

// Lazy-load secondary routes to reduce initial JavaScript bundle size
const About = lazy(() => import('./pages/About'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const Services = lazy(() => import('./pages/Services'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <EnquiryModalProvider>
      <div className="min-h-screen flex flex-col bg-ivory text-ink pb-14 md:pb-0">
        <Navbar />
        <main className="flex-1">
          <PageTransition>
            <Suspense
              fallback={
                <div className="min-h-[60vh] flex items-center justify-center bg-ivory">
                  <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about-us" element={<About />} />
                <Route path="/about" element={<Navigate to="/about-us" replace />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:slug" element={<ProductDetails />} />
                <Route path="/services" element={<Services />} />
                {/* SPA fallback aliases for old GMS-Main-main service URLs (server HTTP 301 handled in _redirects / .htaccess / vercel.json) */}
                <Route path="/services/atl" element={<Navigate to="/products/atl" replace />} />
                <Route path="/service/atl" element={<Navigate to="/products/atl" replace />} />
                <Route path="/services/btl" element={<Navigate to="/products/btl" replace />} />
                <Route path="/service/btl" element={<Navigate to="/products/btl" replace />} />
                <Route path="/services/digital" element={<Navigate to="/products/digital" replace />} />
                <Route path="/service/digital" element={<Navigate to="/products/digital" replace />} />
                <Route path="/services/webdev" element={<Navigate to="/products/web" replace />} />
                <Route path="/service/webdev" element={<Navigate to="/products/web" replace />} />
                <Route path="/services/designing" element={<Navigate to="/products/design" replace />} />
                <Route path="/service/designing" element={<Navigate to="/products/design" replace />} />
                <Route path="/services/printing" element={<Navigate to="/products/printing" replace />} />
                <Route path="/service/printing" element={<Navigate to="/products/printing" replace />} />
                <Route path="/clientele" element={<Navigate to="/testimonials" replace />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/our-work" element={<Navigate to="/portfolio" replace />} />
                <Route path="/testimonials" element={<Testimonials />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/blogs" element={<Navigate to="/admin" replace />} />
                <Route path="/contact-us" element={<Contact />} />
                <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/privacy-policy" element={<Navigate to="/privacy" replace />} />
                <Route path="/privacy.html" element={<Navigate to="/privacy" replace />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/terms-and-conditions" element={<Navigate to="/terms" replace />} />
                <Route path="/terms.html" element={<Navigate to="/terms" replace />} />
                {/* Legacy .html redirects for existing indexed URLs */}
                <Route path="/profile.html" element={<Navigate to="/about-us" replace />} />
                <Route path="/products-services.html" element={<Navigate to="/products" replace />} />
                <Route path="/photos.html" element={<Navigate to="/portfolio" replace />} />
                <Route path="/gallery.html" element={<Navigate to="/portfolio" replace />} />
                <Route path="/testimonial.html" element={<Navigate to="/testimonials" replace />} />
                <Route path="/enquiry.html" element={<Navigate to="/contact-us" replace />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </PageTransition>
        </main>
        <Footer />
        <FloatingActions />
        <EnquiryModal />
      </div>
    </EnquiryModalProvider>
  );
}
