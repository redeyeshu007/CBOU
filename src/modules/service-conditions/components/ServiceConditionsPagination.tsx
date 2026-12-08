'use client';

import { Pagination } from 'antd';
import styles from './ServiceConditionsPage.module.css';

interface ServiceConditionsPaginationProps {
  currentPage: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}

export function ServiceConditionsPagination({
  currentPage,
  pageSize,
  total,
  onChange,
}: ServiceConditionsPaginationProps) {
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
