// src/components/layout/Header.jsx
import React from 'react';
import { User, LogOut } from 'lucide-react';
import { colors } from '../../styles/Theme';
import { appConfig } from '../../config/config';

export default function Header() {
  return (
    <div style={{
      backgroundColor: colors.headerBg,
      color: colors.white,
      padding: '16px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
          Quality Data Portal
        </div>
        <div style={{ fontSize: '14px', color: colors.muted }}>
          current version: {appConfig.version}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <User size={20} />
        <span>Henry Nguyen</span>
        <LogOut size={20} style={{ cursor: 'pointer' }} />
      </div>
    </div>
  );
}
