import './reelBack.css';
import { useLocation, useNavigate } from 'react-router-dom';

// Shown on a page opened from the home reel; returns to the same scroll position.
const ReelBackButton = () => {
  const { state, pathname } = useLocation();
  const navigate = useNavigate();
  if (pathname === '/' || !(state as { fromReel?: boolean } | null)?.fromReel) return null;
  return (
    <button type="button" className="lm-back" onClick={() => navigate('/')}>
      <span aria-hidden="true">→</span> חזרה לדף הבית
    </button>
  );
};

export default ReelBackButton;
