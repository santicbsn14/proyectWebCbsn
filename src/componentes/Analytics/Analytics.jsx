import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ReactGA from 'react-ga4';

const GA_ID = import.meta.env.VITE_GA_ID;
let initialized = false;

const Analytics = () => {
  const location = useLocation();

  useEffect(() => {
    if (GA_ID && !initialized) {
      ReactGA.initialize(GA_ID);
      initialized = true;
    }
  }, []);

  useEffect(() => {
    if (!GA_ID) return;
    ReactGA.send({
      hitType: 'pageview',
      page: location.pathname + location.search,
    });
  }, [location]);

  return null;
};

export default Analytics;
