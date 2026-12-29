import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, ShieldCheck, Sun, Wallet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { ProfileDropdown } from './ProfileModal';
import styles from './AppHeader.module.css';

export function AppHeader({
  title = 'My Payment ...',
  subtitle,
  wide = false,
}) {
  const { user, isAdmin, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const onAdminPage = location.pathname.startsWith('/admin');

  const [menuOpen, setMenuOpen] = useState(false);
  const avatarWrapRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleOutside = (e) => {
      if (avatarWrapRef.current && !avatarWrapRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={`${styles.inner} ${wide ? '' : styles.compactInner}`}>
        <div className={styles.brandGroup}>
          <div className={styles.titleBlock}>
            <h1 className={styles.title}>{title}</h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
        </div>

        <div className={styles.actions}>
          {isAdmin && (
            <>
              <Link
                to="/payments"
                className={`${styles.navPill} ${!onAdminPage ? styles.navPillActive : ''}`}
              >
                <Wallet size={12} />
                <span>Wallet</span>
              </Link>
              <Link
                to="/admin"
                className={`${styles.navPill} ${onAdminPage ? styles.navPillActive : ''}`}
              >
                <ShieldCheck size={12} />
                <span>Admin</span>
              </Link>
            </>
          )}

          {!wide && (
            <>
              <div className={styles.pointsChip} aria-hidden="true">
                <span className={styles.pointsNum}>50</span>
                <span className={styles.starBadge}>★</span>
              </div>
              <div className={styles.walletChip} aria-hidden="true">
                ₹0.00
              </div>
            </>
          )}

          <button
            type="button"
            className={styles.themeToggleBtn}
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user && (
            <div className={styles.avatarWrap} ref={avatarWrapRef}>
              <button
                type="button"
                className={styles.avatarBtn}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label="Open profile menu"
              >
                <span className={styles.avatarPercent}>22%</span>
                <span className={styles.avatarInner}>
                  {user.username?.charAt(0) || 'U'}
                </span>
              </button>

              <ProfileDropdown
                isOpen={menuOpen}
                user={user}
                onClose={() => setMenuOpen(false)}
                onLogout={logout}
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
