import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FiX } from 'react-icons/fi';
import styles from './Modal.module.css';

export const Modal = React.memo(({
  isOpen, 
  onClose, 
  title, 
  children, 
  maxWidth = '600px'
}) => {
  
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className={styles.overlay} onClick={onClose} role="presentation">
      <div 
        className={styles.modalBox} 
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "modal-title" : undefined}
      >
        <button 
          className={styles.closeButton} 
          onClick={onClose} 
          aria-label="Cerrar modal"
        >
          <FiX />
        </button>
        
        {title && <h2 id="modal-title" className={styles.title}>{title}</h2>}
        
        <div>
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
});