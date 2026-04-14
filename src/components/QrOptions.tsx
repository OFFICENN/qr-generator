import type { QrOptions, ErrorCorrectionLevel } from "../hooks/useQrGenerator";

interface QrOptionsProps {
  options: QrOptions;
  onUpdate: <K extends keyof QrOptions>(key: K, value: QrOptions[K]) => void;
}

const sizePresets = [128, 256, 512, 1024];
const ecLevels: { value: ErrorCorrectionLevel; label: string; desc: string }[] = [
  { value: "L", label: "L", desc: "低（7%）" },
  { value: "M", label: "M", desc: "中（15%）" },
  { value: "Q", label: "Q", desc: "高（25%）" },
  { value: "H", label: "H", desc: "最高（30%）" },
];

export function QrOptionsPanel({ options, onUpdate }: QrOptionsProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-200 dark:border-gray-700 space-y-5">
      <div>
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">
          サイズ（px）
        </span>
        <div className="flex rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600">
          {sizePresets.map((size) => (
            <button
              key={size}
              onClick={() => onUpdate("size", size)}
              className={`flex-1 px-3 py-1.5 text-xs font-medium transition-colors ${
                options.size === size
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">
          誤り訂正レベル
        </span>
        <div className="flex rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600">
          {ecLevels.map((ec) => (
            <button
              key={ec.value}
              onClick={() => onUpdate("errorCorrection", ec.value)}
              className={`flex-1 px-3 py-1.5 text-xs font-medium transition-colors ${
                options.errorCorrection === ec.value
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600"
              }`}
              title={ec.desc}
            >
              {ec.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-1">
          {ecLevels.find((e) => e.value === options.errorCorrection)?.desc}
          ：高いほど読み取りやすいが、QRコードが複雑になります
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">
            前景色
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={options.foreground}
              onChange={(e) => onUpdate("foreground", e.target.value)}
              className="w-10 h-10 rounded-lg border border-gray-300 dark:border-gray-600 cursor-pointer"
            />
            <span className="text-xs font-mono text-gray-500">{options.foreground}</span>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">
            背景色
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={options.background}
              onChange={(e) => onUpdate("background", e.target.value)}
              className="w-10 h-10 rounded-lg border border-gray-300 dark:border-gray-600 cursor-pointer"
            />
            <span className="text-xs font-mono text-gray-500">{options.background}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
