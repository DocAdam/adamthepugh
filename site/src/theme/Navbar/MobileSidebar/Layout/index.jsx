import React, {useEffect, useRef} from 'react';
import {useNavbarMobileSidebar, useNavbarSecondaryMenu} from '@docusaurus/theme-common/internal';
import Layout from '@theme-original/Navbar/MobileSidebar/Layout';
import styles from './styles.module.css';

function wrapTab(event) {
  if (event.key !== 'Tab') return;
  const controls = Array.from(event.currentTarget.querySelectorAll('a[href], button, [tabindex]'))
    .filter((item) => item.tabIndex >= 0 && !item.disabled && !item.closest('[inert]') && item.getClientRects().length > 0);
  const first = controls[0];
  const last = controls.at(-1);
  const end = event.shiftKey ? first : last;
  if (end && document.activeElement === end) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

export default function MobileMenuLayout(props) {
  const dialogRef = useRef(null);
  const {shown, toggle} = useNavbarMobileSidebar();
  const {shown: secondaryShown} = useNavbarSecondaryMenu();

  useEffect(() => {
    if (!shown) return undefined;
    const dialog = dialogRef.current;
    const opener = dialog.closest('nav').querySelector('.navbar__toggle');
    dialog.showModal();
    dialog.querySelector('.navbar-sidebar__close').focus();
    return () => {
      dialog.close();
      opener?.focus({preventScroll: true});
    };
  }, [shown]);

  useEffect(() => {
    const dialog = dialogRef.current;
    // Back to main menu makes the previously focused panel inert.
    if (dialog.open && !secondaryShown) {
      dialog.querySelector('.navbar-sidebar__item:not([inert]) a[href]')?.focus();
    }
  }, [secondaryShown]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label="Navigation menu"
      onKeyDown={wrapTab}
      onCancel={(event) => {
        event.preventDefault();
        toggle();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) toggle();
      }}>
      <Layout {...props} />
    </dialog>
  );
}
