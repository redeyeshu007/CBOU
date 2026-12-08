'use client';

import type { ReactNode } from 'react';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { App, ConfigProvider } from 'antd';
import { antdThemeConfig } from '@/config/theme.config';

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <AntdRegistry>
      <ConfigProvider theme={antdThemeConfig}>
        <App>{children}</App>
      </ConfigProvider>
    </AntdRegistry>
  );
}
