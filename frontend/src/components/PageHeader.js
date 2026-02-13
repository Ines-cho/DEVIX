import React from 'react';
import logo from '../assets/images/logo.png';
import './PageHeader.css';

const PageHeader = ({ title, subtitle, children, variant = 'gradient', onBack }) => {
  return (
    <div className={`page-header page-header--${variant}`}>
      <div className="page-header__top">
        <img src={logo} alt="Neural" className="page-header__logo" />
        {onBack && (
          <button className="page-header__back" onClick={onBack}>←</button>
        )}
      </div>
      <div className="page-header__content">
        <h1 className="page-header__title">{title}</h1>
        {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
};

export default PageHeader;
