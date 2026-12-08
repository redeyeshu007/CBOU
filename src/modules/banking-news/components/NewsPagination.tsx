'use client';

import { Pagination } from 'antd';
import styles from './BankingNewsPage.module.css';

interface NewsPaginationProps {
  currentPage: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}

export function NewsPagination({
  currentPage,
  pageSize,
  total,
  onChange,
}: NewsPaginationProps) {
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
