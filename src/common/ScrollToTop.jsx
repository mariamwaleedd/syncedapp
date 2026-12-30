import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // The app scrolls inside the phone frame, not the window.
    document.querySelector('.app-content')?.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
