import type { ThemeConfig } from 'antd';

export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: 'var(--color-core-brand-6)',
    colorText: 'var(--color-text-text-primary)',
    colorTextSecondary: 'var(--color-text-text-secondary)',
    colorTextTertiary: 'var(--color-text-text-tertiary)',
    colorSuccess: 'var(--color-text-text-success)',
    colorError: 'var(--color-text-text-error)',
    colorWarning: 'var(--color-text-text-warning)',
    colorBgBase: 'var(--color-bg-primary)',
    colorBgContainer: 'var(--color-bg-secondary)',
    colorBorder: 'var(--color-line-border-subtle)',
    borderRadius: 8
  },
  components: {
    Card: {
      borderRadiusLG: 16
    },
    Button: {
      borderRadius: 8,
      fontWeight: 700
    },
    Table: {
      borderColor: 'var(--color-line-border-subtle)',
      headerBg: 'var(--color-bg-secondary)',
      rowHoverBg: 'var(--color-bg-primary)'
    }
  }
};
