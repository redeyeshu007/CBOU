'use client';

import { Pagination } from 'antd';
import styles from './BankFlagPage.module.css';

interface BankFlagPaginationProps {
  currentPage: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}

export function BankFlagPagination({
  currentPage,
  pageSize,
  total,
  onChange,
}: BankFlagPaginationProps) {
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
