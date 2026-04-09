import { useState, useCallback, useEffect } from "react";
import QRCode from "qrcode";

export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";

export interface QrOptions {
  size: number;
  errorCorrection: ErrorCorrectionLevel;
  foreground: string;
  background: string;
}

const DEFAULT_OPTIONS: QrOptions = {
  size: 256,
  errorCorrection: "M",
  foreground: "#000000",
  background: "#ffffff",
};

export function useQrGenerator() {
  const [text, setText] = useState("");
  const [options, setOptions] = useState<QrOptions>(DEFAULT_OPTIONS);
  const [dataUrl, setDataUrl] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async () => {
    if (!text.trim()) {
      setDataUrl("");
      setError(null);
      return;
    }
    try {
      const url = await QRCode.toDataURL(text, {
        width: options.size,
        margin: 2,
        errorCorrectionLevel: options.errorCorrection,
        color: {
          dark: options.foreground,
          light: options.background,
        },
      });
      setDataUrl(url);
      setError(null);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "QRコードの生成に失敗しました";
      setError(msg);
      setDataUrl("");
    }
  }, [text, options]);

  useEffect(() => {
    const timer = setTimeout(() => {
      generate();
    }, 300);
    return () => clearTimeout(timer);
  }, [generate]);

  const updateOption = useCallback(
    <K extends keyof QrOptions>(key: K, value: QrOptions[K]) => {
      setOptions((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const downloadPng = useCallback(() => {
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "qrcode.png";
    a.click();
  }, [dataUrl]);

  const downloadSvg = useCallback(async () => {
    if (!text.trim()) return;
    try {
      const svgString = await QRCode.toString(text, {
        type: "svg",
        width: options.size,
        margin: 2,
        errorCorrectionLevel: options.errorCorrection,
        color: {
          dark: options.foreground,
          light: options.background,
        },
      });
      const blob = new Blob([svgString], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "qrcode.svg";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setError("SVGのダウンロードに失敗しました");
    }
  }, [text, options]);

  const clear = useCallback(() => {
    setText("");
    setDataUrl("");
    setError(null);
  }, []);

  return {
    text,
    setText,
    options,
    updateOption,
    dataUrl,
    error,
    downloadPng,
    downloadSvg,
    clear,
  };
}
