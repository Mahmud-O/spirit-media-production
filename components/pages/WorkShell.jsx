'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import WorkMain from '@/components/pages/Work';

/* Holds the work-list sort so the header dropdown and the mobile
   sort buttons drive the same React state (was spirit-work.js). */
export default function WorkShell({ lang }) {
  const [sort, setSort] = useState('oldest');
  return (
    <>
      <Header lang={lang} current="work" sorter sort={sort} onSort={setSort} />
      <WorkMain lang={lang} sort={sort} onSort={setSort} />
    </>
  );
}
