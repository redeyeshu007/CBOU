'use client';

import { Pagination } from 'antd';
import styles from './LegalNewsPage.module.css';

interface LegalNewsPaginationProps {
  currentPage: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}

export function LegalNewsPagination({
  currentPage,
  pageSize,
  total,
  onChange,
}: LegalNewsPaginationProps) {
  if (total <= pageSize) {
    return null;
  }

  return (
    <div className={styles.paginationWrap}>
      <Pagination
        current={currentPage}
        pageSize={pageSize}
        total={total}
        onChange={onChange}
        showSizeChanger={false}
      />
    </div>
  );
}
