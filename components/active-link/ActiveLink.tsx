'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'

interface ActiveLinkProps {
    path: string;
    text: string;
    key: string;
}

export const ActiveLink = ({ path, text, key }: ActiveLinkProps) => {
  const pathName = usePathname();
    /*         <Link href={path} className={`nav-item ${window.location.pathname === path ? 'active' : ''}`}>*/
  return (
    <li key={key}>
        <Link href={path} className={`nav-item ${pathName === path ? 'active' : ''}`}>
          {text}
        </Link>
    </li>
  )
}
