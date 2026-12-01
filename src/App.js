import React, { Suspense, lazy, useEffect } from 'react';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home'));
const Explore = lazy(() => import('./pages/Explore'));
const About = lazy(() => import('./pages/About'));
const Support = lazy(() => import('./pages/Support'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PageLoader = () => (
    <div className="h-screen w-full flex flex-col items-center justify-center gap-4 bg-background">
        <img src="/logoarheo.png" alt="" className="w-14 h-14 animate-pulse" />
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Učitavanje…</span>
    </div>
);

// Pri promjeni stranice vrati scroll na vrh (osim kad je u URL-u #sidro)
const ScrollToTop = () => {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (!hash) window.scrollTo(0, 0);
    }, [pathname, hash]);
    return null;
};

const App = () => {
    return (
        <Theme appearance="light" accentColor="bronze" radius="large">
            <Router>
                <ScrollToTop />
                <Suspense fallback={<PageLoader />}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/explore" element={<Explore />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/support" element={<Support />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </Suspense>
                <ToastContainer position="bottom-center" autoClose={2500} newestOnTop closeOnClick pauseOnHover theme="dark" />
            </Router>
        </Theme>
    );
};

export default App;
