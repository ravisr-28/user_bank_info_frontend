import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Headphones,
  HelpCircle,
  Info,
  LayoutGrid,
  LogOut,
  MessageCircle,
  MessageSquareText,
  ShieldCheck,
  User,
  Wallet,
} from 'lucide-react';
import styles from './ProfileModal.module.css';

export function ProfileDropdown({ isOpen, user, onClose, onLogout }) {
  const [showUserInfo, setShowUserInfo] = useState(false);
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div className={styles.dropdown} role="menu" aria-label="Profile options">
      {showUserInfo && (
        <div className={styles.userInfoHeader}>
          <p className={styles.userInfoName}>@{user?.username}</p>
          <p className={styles.userInfoEmail}>{user?.email}</p>
        </div>
      )}

      {user?.role === 'admin' && (
        <>
          <button
            type="button"
            role="menuitem"
            className={styles.menuItem}
            onClick={() => {
              onClose();
              navigate('/admin');
            }}
          >
            <span className={styles.menuLeft}>
              <ShieldCheck size={16} className={styles.menuIcon} />
              <span>Admin Panel</span>
            </span>
          </button>
          <button
            type="button"
            role="menuitem"
            className={styles.menuItem}
            onClick={() => {
              onClose();
              navigate('/payments');
            }}
          >
            <span className={styles.menuLeft}>
              <Wallet size={16} className={styles.menuIcon} />
              <span>My Payments</span>
            </span>
          </button>
          <div className={styles.divider} />
        </>
      )}

      <button
        type="button"
        role="menuitem"
        className={styles.menuItem}
        onClick={() => setShowUserInfo((prev) => !prev)}
      >
        <span className={styles.menuLeft}>
          <User size={16} className={styles.menuIcon} />
          <span>My Profile</span>
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <span className={styles.promoBadge}>
            Get 1300 <span className={styles.promoStar}>★</span>
          </span>
          <span className={styles.freeTag}>Free</span>
        </span>
      </button>

      <button type="button" role="menuitem" className={styles.menuItem} onClick={onClose}>
        <span className={styles.menuLeft}>
          <Bell size={16} className={styles.menuIcon} />
          <span>Notifications</span>
        </span>
        <span className={styles.notifCount}>1</span>
      </button>

      <button type="button" role="menuitem" className={styles.menuItem} onClick={onClose}>
        <span className={styles.menuLeft}>
          <Headphones size={16} className={styles.menuIcon} />
          <span>Help and Support</span>
        </span>
      </button>

      <button
        type="button"
        role="menuitem"
        className={`${styles.menuItem} ${styles.menuItemOrange}`}
        onClick={onClose}
      >
        <span className={styles.menuLeft}>
          <MessageCircle size={16} className={styles.menuIcon} />
          <span>Chat with US</span>
        </span>
      </button>

      <button type="button" role="menuitem" className={styles.menuItem} onClick={onClose}>
        <span className={styles.menuLeft}>
          <MessageSquareText size={16} className={styles.menuIcon} />
          <span>Feedback</span>
        </span>
      </button>

      <div className={styles.divider} />

      <button type="button" role="menuitem" className={styles.menuItem} onClick={onClose}>
        <span className={styles.menuLeft}>
          <HelpCircle size={16} className={styles.menuIcon} />
          <span>FAQ</span>
        </span>
      </button>

      <button type="button" role="menuitem" className={styles.menuItem} onClick={onClose}>
        <span className={styles.menuLeft}>
          <Info size={16} className={styles.menuIcon} />
          <span>About</span>
        </span>
      </button>

      <button type="button" role="menuitem" className={styles.menuItem} onClick={onClose}>
        <span className={styles.menuLeft}>
          <LayoutGrid size={16} className={styles.menuIcon} />
          <span>Platform Listing</span>
        </span>
      </button>

      <div className={styles.divider} />

      <button
        type="button"
        role="menuitem"
        className={styles.menuItem}
        onClick={() => {
          onClose();
          onLogout();
        }}
      >
        <span className={styles.menuLeft}>
          <LogOut size={16} className={styles.menuIcon} />
          <span>Sign Out</span>
        </span>
      </button>
    </div>
  );
}
