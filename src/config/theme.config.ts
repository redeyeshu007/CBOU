import type { ThemeConfig } from 'antd';

export const antdThemeConfig: ThemeConfig = {
  token: {
    colorPrimary: '#C65B42',
    colorInfo: '#E88B61',
    colorBgBase: '#FFFFFF',
    colorBgContainer: '#FFFFFF',
    colorBgLayout: '#FFF7F3',
    colorText: '#202124',
    colorTextBase: '#202124',
    colorTextSecondary: '#666666',
    colorBorder: '#E5E5E5',
    colorBorderSecondary: '#F0F0F0',
    fontFamily: "var(--font-poppins), 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
    fontSize: 16,
    borderRadius: 8,
    borderRadiusSM: 6,
    borderRadiusLG: 12,
  },
  components: {
    Button: {
      borderRadius: 6,
      controlHeight: 40,
      fontWeight: 500,
    },
    Card: {
      borderRadiusLG: 12,
      colorBorderSecondary: '#E5E5E5',
    },
    Menu: {
      itemColor: '#202124',
      itemHoverColor: '#C65B42',
      itemSelectedColor: '#C65B42',
      horizontalItemSelectedColor: '#C65B42',
    },
    Table: {
      borderColor: '#E5E5E5',
      headerBg: '#FFF7F3',
      headerColor: '#202124',
    },
    Breadcrumb: {
      itemColor: '#666666',
      lastItemColor: '#202124',
      linkHoverColor: '#C65B42',
    },
  },
};
