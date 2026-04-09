interface QrPreviewProps {
  dataUrl: string;
  error: string | null;
  onDownloadPng: () => void;
  onDownloadSvg: () => void;
}

export function QrPreview({ dataUrl, error, onDownloadPng, onDownloadSvg }: QrPreviewProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-200 dark:border-gray-700">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
        プレビュー
      </label>

      <div className="flex justify-center">
        {error ? (
          <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs w-full">
            <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        ) : dataUrl ? (
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 bg-white rounded-xl shadow-inner">
              <img src={dataUrl} alt="QRコード" className="w-48 h-48 sm:w-64 sm:h-64" />
            </div>
            <div className="flex gap-3">
              <button
                onClick={onDownloadPng}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                PNG
              </button>
              <button
                onClick={onDownloadSvg}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium text-sm transition-colors shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                SVG
              </button>
            </div>
          </div>
        ) : (
          <div className="w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-900 border-2 border-dashed border-gray-300 dark:border-gray-600">
            <p className="text-sm text-gray-400 dark:text-gray-500 text-center px-4">
              テキストを入力するとQRコードが表示されます
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
