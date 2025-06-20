'use client';

import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import React from 'react';

type Props = {
  /** PDF化したい要素のID */
  containerId: string;
  /** 保存時のファイル名（拡張子不要） */
  fileName: string;
  /** ボタンラベル */
  label?: string;
  /** ボタンに付与するクラス名 */
  className?: string;
};

export default function PdfDownloadButton({
  containerId,
  fileName,
  label = 'PDF ダウンロード',
  className = '',
}: Props) {
  const handleDownloadPDF = async () => {
    const node = document.getElementById(containerId);
    if (!node) {
      console.error(`Element with id="${containerId}" not found`);
      return;
    }

    try {
      // 2倍解像度でキャプチャ
      const dataUrl = await toPng(node, { pixelRatio: 2 });
      const pdf = new jsPDF({ orientation: 'portrait' });
      const { width: imgW, height: imgH } = pdf.getImageProperties(dataUrl);
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = (imgH * pageW) / imgW;

      pdf.addImage(dataUrl, 'PNG', 0, 0, pageW, pageH);
      pdf.save(`${fileName}.pdf`);
    } catch (e) {
      console.error('PDF生成エラー:', e);
      alert('PDFの生成に失敗しました。詳細はコンソールを確認してください。');
    }
  };

  return (
    <button
      type="button"
      className={`${className} bg-gray-400 px-6 py-2 rounded font-bold hover:bg-gray-500`}
      onClick={handleDownloadPDF}
    >
      {label}
    </button>
  );
}
