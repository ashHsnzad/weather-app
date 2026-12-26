import { useEffect } from "react";
import { useLocation } from "react-router";
function ScrollTo({ currentData }) {
  const location = useLocation();
  useEffect(() => {
    const targetId = location?.state?.scrollTo;
    if (!targetId) {
      window.scrollTo({
        top: 0,
      });
    }
    if (targetId) {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth"
      });

    }
  }, [location?.state, location.pathname, currentData]);

  return null;
}
export default ScrollTo;
