"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";

interface QrCodeBoxProps {
  value: string;
  size?: number;
  darkColor?: string;
  label?: string;
  className?: string;
}

export function QrCodeBox({
  value,
  size = 180,
  darkColor = "#2D2A26",
  label,
  className = "",
}: QrCodeBoxProps) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(value || "THEAP", {
      width: size * 2,
      margin: 2,
      color: {
        dark: darkColor,
        light: "#FFFFFF",
      },
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {
        if (active) setDataUrl("");
      });
    return () => {
      active = false;
    };
  }, [value, size, darkColor]);

  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      <div
        className="rounded-2xl border border-[#E8E2D8] bg-white p-2.5 shadow-sm"
        style={{ width: size + 20, height: size + 20 }}
      >
        {dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={dataUrl}
            alt={label || "QR Code"}
            className="h-full w-full rounded-lg object-contain"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-[#6B6661]">
            QR...
          </div>
        )}
      </div>
      {label && (
        <span className="mt-2 text-xs font-medium tracking-wide text-[#6B6661]">
          {label}
        </span>
      )}
    </div>
  );
}
