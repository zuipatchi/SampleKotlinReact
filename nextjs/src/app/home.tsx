
"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Kotlin Spring bootと疎通確認するための仮のホームコンポーネント
const Home: React.FC = () => {
  return (
    <>
      <Link href="/login">ログイン</Link>
    </>
  )
};

export default Home;
