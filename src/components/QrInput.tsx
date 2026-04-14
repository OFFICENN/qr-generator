interface QrInputProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

export function QrInput({ value, onChange, onClear }: QrInputProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-200 dark:border-gray-700">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
        テキスト / URL を入力
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="https://example.com やテキストを入力"
        rows={3}
        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-y transition-colors"
      />
      {value && (
        <div className="flex justify-end mt-2">
          <button
            onClick={onClear}
            className="text-xs text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
          >
            クリア
          </button>
        </div>
      )}
    </div>
  );
}
