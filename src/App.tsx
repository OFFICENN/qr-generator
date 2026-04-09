import { useState, useCallback } from "react";
import { Header } from "./components/Header";
import { DarkModeToggle } from "./components/DarkModeToggle";
import { QrInput } from "./components/QrInput";
import { QrPreview } from "./components/QrPreview";
import { QrOptionsPanel } from "./components/QrOptions";
import { Toast } from "./components/Toast";
import { NameSettingModal } from "./components/NameSettingModal";
import { useQrGenerator } from "./hooks/useQrGenerator";
import { useUserName } from "./hooks/useUserName";
import { useDarkMode } from "./hooks/useDarkMode";

export default function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showNameModal, setShowNameModal] = useState(false);

  const {
    text,
    setText,
    options,
    updateOption,
    dataUrl,
    error,
    downloadPng,
    downloadSvg,
    clear,
  } = useQrGenerator();

  const { userName, updateUserName, isLocked } = useUserName();
  const { isDark, toggleDarkMode } = useDarkMode();

  const handleShowToast = useCallback((message: string) => {
    setToastMessage(null);
    requestAnimationFrame(() => setToastMessage(message));
  }, []);

  const handleDownloadPng = useCallback(() => {
    downloadPng();
    handleShowToast("PNGをダウンロードしました");
  }, [downloadPng, handleShowToast]);

  const handleDownloadSvg = useCallback(() => {
    downloadSvg();
    handleShowToast("SVGをダウンロードしました");
  }, [downloadSvg, handleShowToast]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <DarkModeToggle isDark={isDark} onToggle={toggleDarkMode} />

      <div className="max-w-2xl mx-auto px-4 pb-12">
        <Header
          userName={userName}
          isLocked={isLocked}
          onOpenSettings={() => setShowNameModal(true)}
        />

        <div className="space-y-4">
          <QrInput value={text} onChange={setText} onClear={clear} />
          <QrPreview
            dataUrl={dataUrl}
            error={error}
            onDownloadPng={handleDownloadPng}
            onDownloadSvg={handleDownloadSvg}
          />
          <QrOptionsPanel options={options} onUpdate={updateOption} />
        </div>

        <footer className="mt-10 text-center text-xs text-gray-400 dark:text-gray-500">
          {!isLocked && (
            <button
              onClick={() => setShowNameModal(true)}
              className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              名前を設定する
            </button>
          )}
          <p className="mt-2">&copy; OFFICENN</p>
        </footer>
      </div>

      {showNameModal && !isLocked && (
        <NameSettingModal
          currentName={userName}
          onSave={updateUserName}
          onClose={() => setShowNameModal(false)}
        />
      )}

      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}
    </div>
  );
}
