"use client";

import { useEffect, useMemo, useRef, useState, ChangeEvent } from "react";
import JSZip from "jszip";
import {
  BG_COLORS,
  CATEGORIES,
  STYLES,
  getStyle,
  type BgColor,
  type CategoryId,
} from "../lib/styles";
import { PRINT_SIZES, generatePhotoSheet } from "../lib/photoSheet";
import {
  generateLinkedInProfile,
  generateResumePhoto,
  generatePassportVisaCut,
  generateEmailSignature,
  generateCircleProfile,
  generateBgRemovedPng,
  resizeImageToSns,
  SNS_SIZES,
} from "../lib/packageGenerator";
import CompareSlider from "./CompareSlider";
import { useI18n } from "./I18nContext";

interface ModelSuccessResult {
  success: true;
  imageUrl: string;
  timeSec: string;
}

interface ModelErrorResult {
  success: false;
  error: string;
}

type ModelResult = ModelSuccessResult | ModelErrorResult;

interface GenerationResult {
  lite: ModelResult;
  pro: ModelResult;
}

function compressImage(file: File, maxWidth = 1200, maxHeight = 1600, quality = 0.85): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas context creation failed"));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const compressedBase64 = canvas.toDataURL("image/jpeg", quality);
        resolve(compressedBase64);
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
}

export default function UploadCard() {
  const { t } = useI18n();

  const [selfieBase64, setSelfieBase64] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [category, setCategory] = useState<CategoryId>("business_id");
  const [selectedStyleId, setSelectedStyleId] = useState<string>("business");
  const [bgColor, setBgColor] = useState<BgColor>("white");
  const [customPrompt, setCustomPrompt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [usedStyleId, setUsedStyleId] = useState<string>("business");

  // All-in-One Package States
  const [activeModel, setActiveModel] = useState<"pro" | "lite">("pro");
  const [sigName, setSigName] = useState("홍길동");
  const [sigTitle, setSigTitle] = useState("마케팅 팀장");
  const [sigEmail, setSigEmail] = useState("gildong@company.com");
  const [bgTolerance, setBgTolerance] = useState(45);

  // Generated Pack Image URLs
  const [linkedinUrl, setLinkedinUrl] = useState<string>("");
  const [resumeUrl, setResumeUrl] = useState<string>("");
  const [passportUrl, setPassportUrl] = useState<string>("");
  const [emailSigUrl, setEmailSigUrl] = useState<string>("");
  const [circleUrl, setCircleUrl] = useState<string>("");
  const [bgRemovedUrl, setBgRemovedUrl] = useState<string>("");
  const [isPackGenerating, setIsPackGenerating] = useState(false);
  const [isDownloadingAll, setIsDownloadingAll] = useState(false);

  // 4x6 Sheet states
  const [printSizeId, setPrintSizeId] = useState<string>(PRINT_SIZES[1].id);
  const [isSheetGenerating, setIsSheetGenerating] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadingMessages = useMemo(() => [
    t("loading_msg_1"),
    t("loading_msg_2"),
    t("loading_msg_3"),
    t("loading_msg_4"),
    t("loading_msg_5"),
  ], [t]);

  // Rotate loading messages
  useEffect(() => {
    if (!isLoading) return;
    setLoadingMsgIdx(0);
    const timer = setInterval(() => {
      setLoadingMsgIdx((i) => (i + 1) % loadingMessages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isLoading, loadingMessages.length]);

  const stylesInCategory = useMemo(
    () => STYLES.filter((s) => s.category === category),
    [category]
  );

  const selectedStyle = getStyle(selectedStyleId);
  const usedStyle = getStyle(usedStyleId);

  // Auto fallback to 'lite' if 'pro' model fails
  useEffect(() => {
    if (result) {
      if (result.pro.success) {
        setActiveModel("pro");
      } else if (result.lite.success) {
        setActiveModel("lite");
      }
    }
  }, [result]);

  // Generate All Package items in real-time when inputs or model selection changes
  useEffect(() => {
    if (!result) return;
    const modelResult = activeModel === "pro" ? result.pro : result.lite;
    if (!modelResult.success) return;

    const baseImgUrl = modelResult.imageUrl;
    let active = true;

    const generatePack = async () => {
      setIsPackGenerating(true);
      try {
        const [lnk, rsm, pst, sig, cir, bgr] = await Promise.all([
          generateLinkedInProfile(baseImgUrl),
          generateResumePhoto(baseImgUrl),
          generatePassportVisaCut(baseImgUrl),
          generateEmailSignature(baseImgUrl, { name: sigName, title: sigTitle, email: sigEmail }),
          generateCircleProfile(baseImgUrl),
          generateBgRemovedPng(baseImgUrl, bgTolerance),
        ]);

        if (active) {
          setLinkedinUrl(lnk);
          setResumeUrl(rsm);
          setPassportUrl(pst);
          setEmailSigUrl(sig);
          setCircleUrl(cir);
          setBgRemovedUrl(bgr);
        }
      } catch (err) {
        console.error("Failed to generate package items", err);
      } finally {
        if (active) {
          setIsPackGenerating(false);
        }
      }
    };

    generatePack();

    return () => {
      active = false;
    };
  }, [result, activeModel, sigName, sigTitle, sigEmail, bgTolerance]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const files = e.target.files;
    if (!files || files.length === 0) return;
    processFile(files[0]);
  };

  const processFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError(t("upload_error_mime"));
      setSelfieBase64(null);
      setFileName(null);
      return;
    }

    const maxSize = 8 * 1024 * 1024;
    if (file.size > maxSize) {
      setError(t("upload_error_size"));
      setSelfieBase64(null);
      setFileName(null);
      return;
    }

    setFileName(file.name);

    try {
      const compressedDataUrl = await compressImage(file);
      setSelfieBase64(compressedDataUrl);
    } catch (err) {
      console.warn("Image compression failed, using original file instead. Error:", err);
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelfieBase64(event.target.result as string);
        } else {
          setError(t("upload_error_compress"));
          setSelfieBase64(null);
          setFileName(null);
        }
      };
      reader.onerror = () => {
        setError(t("upload_error_compress"));
        setSelfieBase64(null);
        setFileName(null);
      };
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setError(null);
    const files = e.dataTransfer.files;
    if (!files || files.length === 0) return;
    processFile(files[0]);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelfieBase64(null);
    setFileName(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const selectCategory = (id: CategoryId) => {
    setCategory(id);
    if (id === "social_custom") {
      setSelectedStyleId("sns");
    } else {
      const first = STYLES.find((s) => s.category === id);
      if (first) setSelectedStyleId(first.id);
    }
  };

  const pickRandomStyle = () => {
    const pool = STYLES.filter((s) => s.id !== "custom" && s.id !== selectedStyleId);
    const picked = pool[Math.floor(Math.random() * pool.length)] ?? STYLES[0];
    setCategory(picked.category);
    setSelectedStyleId(picked.id);
  };

  const handleSubmit = async () => {
    if (!selfieBase64) return;
    if (selectedStyleId === "custom" && !customPrompt.trim()) {
      setError(t("custom_error_empty"));
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageBase64: selfieBase64,
          styleId: selectedStyleId,
          bgColor,
          customPrompt: selectedStyleId === "custom" ? customPrompt.trim() : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI Image Generation Error");
      }

      setUsedStyleId(selectedStyleId);
      setResult({
        lite: data.lite,
        pro: data.pro,
      });
    } catch (err: unknown) {
      console.error(err);
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg || "Network error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = async (imageUrl: string, label: string) => {
    try {
      const blob = await (await fetch(imageUrl)).blob();
      const file = new File([blob], `proshot_${usedStyleId}.png`, { type: blob.type });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: `ProShot — ${label}`,
          text: "ProShot AI 📸",
          files: [file],
        });
      } else {
        await navigator.clipboard?.write?.([
          new ClipboardItem({ [blob.type]: blob }),
        ]);
        alert(t("result_share_success_clipboard"));
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      console.error(err);
      alert(t("result_share_unsupported"));
    }
  };

  // ZIP all 19 layout files for immediate one-click downloading
  const handleDownloadAllPack = async () => {
    if (!result) return;
    const modelResult = activeModel === "pro" ? result.pro : result.lite;
    if (!modelResult.success) return;

    setIsDownloadingAll(true);
    try {
      const zip = new JSZip();

      // Add individual generated items
      const base64Parts = [
        { name: "01_linkedin_profile.png", url: linkedinUrl },
        { name: "02_resume_photo.png", url: resumeUrl },
        { name: "03_passport_visa_photo.png", url: passportUrl },
        { name: "04_email_signature.png", url: emailSigUrl },
        { name: "05_circle_profile.png", url: circleUrl },
        { name: "06_bg_removed.png", url: bgRemovedUrl },
      ];

      for (const p of base64Parts) {
        if (p.url) {
          const raw = p.url.split("base64,")[1];
          if (raw) zip.file(p.name, raw, { base64: true });
        }
      }

      // Add 4x6 print sheets for all standard sizes
      for (const size of PRINT_SIZES) {
        const { dataUrl } = await generatePhotoSheet(modelResult.imageUrl, size);
        const raw = dataUrl.split("base64,")[1];
        if (raw) zip.file(`07_print_sheet_${size.id}.png`, raw, { base64: true });
      }

      // Add 10 SNS sizes
      for (const size of SNS_SIZES) {
        const snsUrl = await resizeImageToSns(modelResult.imageUrl, size);
        const raw = snsUrl.split("base64,")[1];
        if (raw) zip.file(`08_sns_${size.id}.png`, raw, { base64: true });
      }

      const content = await zip.generateAsync({ type: "blob" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(content);
      a.download = `proshot_all_in_one_package_${usedStyleId}.zip`;
      a.click();
    } catch (err) {
      console.error("ZIP Generation error:", err);
      alert("ZIP 생성 중 문제가 발생했습니다.");
    } finally {
      setIsDownloadingAll(false);
    }
  };

  const handleSnsBundleDownload = async () => {
    if (!result) return;
    const modelResult = activeModel === "pro" ? result.pro : result.lite;
    if (!modelResult.success) return;

    setIsDownloadingAll(true);
    try {
      const zip = new JSZip();

      // Add 10 SNS sizes
      for (const size of SNS_SIZES) {
        const snsUrl = await resizeImageToSns(modelResult.imageUrl, size);
        const raw = snsUrl.split("base64,")[1];
        if (raw) zip.file(`sns_${size.id}.png`, raw, { base64: true });
      }

      const content = await zip.generateAsync({ type: "blob" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(content);
      a.download = `proshot_sns_10sizes_${usedStyleId}.zip`;
      a.click();
    } catch (err) {
      console.error("SNS Bundle download error:", err);
      alert("SNS 번들 생성 중 에러가 발생했습니다.");
    } finally {
      setIsDownloadingAll(false);
    }
  };

  const handleSingleSheetDownload = async () => {
    if (!result) return;
    const modelResult = activeModel === "pro" ? result.pro : result.lite;
    if (!modelResult.success) return;
    const size = PRINT_SIZES.find((s) => s.id === printSizeId) ?? PRINT_SIZES[1];

    setIsSheetGenerating(true);
    try {
      const { dataUrl, count } = await generatePhotoSheet(modelResult.imageUrl, size);
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `proshot_sheet_${size.id}_${count}cut.png`;
      a.click();
    } catch (err) {
      console.error(err);
      setError(t("print_sheet_error"));
    } finally {
      setIsSheetGenerating(false);
    }
  };

  const resetForNewStyle = () => {
    setResult(null);
    setError(null);
  };

  const resetAll = () => {
    setResult(null);
    setSelfieBase64(null);
    setFileName(null);
    setError(null);
    setCustomPrompt("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const displayStyleName = selectedStyleId === "custom"
    ? t("custom_style_label")
    : (selectedStyle ? t(selectedStyle.labelKey) : "");

  // ─────────────────────────── 1. Loading State ───────────────────────────
  if (isLoading) {
    return (
      <div className="w-full max-w-xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl border border-slate-100 p-8 shadow-xl shadow-slate-200/50 flex flex-col items-center justify-center min-h-[380px]">
        <div className="relative w-16 h-16 mb-6">
          <div className="absolute inset-0 rounded-full border-4 border-slate-100" />
          <div className="absolute inset-0 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center text-xl">
            {selectedStyle?.emoji ?? "✨"}
          </div>
        </div>
        <h3 className="text-lg font-bold text-slate-800 mb-2 transition-all text-center">
          {loadingMessages[loadingMsgIdx]}
        </h3>
        <p className="text-slate-400 text-xs text-center max-w-xs leading-relaxed font-medium">
          {t("loading_desc_template", { style: displayStyleName })}
        </p>
      </div>
    );
  }

  // ─────────────────────────── 2. Result View ───────────────────────────
  if (result) {
    const bestResult = result.pro.success ? result.pro : result.lite.success ? result.lite : null;
    const usedLabel = usedStyleId === "custom" ? t("custom_style_label") : (usedStyle ? t(usedStyle.labelKey) : "Profile");

    return (
      <div className="w-full max-w-5xl mx-auto bg-white/95 backdrop-blur-md rounded-3xl border border-slate-100/80 p-6 sm:p-8 shadow-2xl shadow-slate-300/40 space-y-10">
        
        {/* Header Summary */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100 mb-3 shadow-sm">
            {usedStyle?.emoji ?? "✨"} {usedLabel} {t("result_title_tag")}
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">{t("result_title")}</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">{t("result_desc")}</p>
        </div>

        {/* Model Results In Detail */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              key: "lite" as const,
              data: result.lite,
              name: t("model_lite_title"),
              tag: t("model_lite_tag"),
              nameClass: "text-indigo-700 bg-indigo-50",
              cost: t("result_cost_lite"),
              costDetail: t("result_cost_detail_lite"),
              btnClass: "bg-slate-900 hover:bg-slate-800",
            },
            {
              key: "pro" as const,
              data: result.pro,
              name: t("model_pro_title"),
              tag: t("model_pro_tag"),
              nameClass: "text-violet-700 bg-violet-50",
              cost: t("result_cost_pro"),
              costDetail: "",
              btnClass: "bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/10",
            },
          ].map((card) => (
            <div
              key={card.key}
              className={`bg-slate-50/50 rounded-2xl border p-5 flex flex-col items-center shadow-sm transition-all duration-300 ${
                activeModel === card.key
                  ? "border-indigo-400 bg-indigo-50/10 ring-4 ring-indigo-500/5 shadow-md"
                  : "border-slate-100"
              }`}
            >
              <div className="w-full flex items-center justify-between mb-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-xl ${card.nameClass}`}>
                  {card.name}
                </span>
                <span className="text-[10px] font-bold text-slate-400">{card.tag}</span>
              </div>

              {card.data.success ? (
                <>
                  <div className="relative w-full aspect-[3/4] max-w-[210px] rounded-xl overflow-hidden shadow-md border-2 border-white ring-4 ring-slate-100 mb-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.data.imageUrl}
                      alt={`${card.name} result`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Active selector & download actions */}
                  <div className="w-full space-y-2">
                    <button
                      onClick={() => setActiveModel(card.key)}
                      className={`w-full text-xs font-bold py-2.5 rounded-xl transition-all ${
                        activeModel === card.key
                          ? "bg-indigo-600 text-white shadow-md"
                          : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {activeModel === card.key ? "✓ 패키지 기본 소스로 사용됨" : "이 사진으로 패키지 구성하기"}
                    </button>
                    <div className="flex gap-2">
                      <a
                        href={card.data.imageUrl}
                        download={`proshot_${card.key}_${usedStyleId}.png`}
                        className={`flex-1 text-white text-xs font-bold py-2.5 rounded-xl text-center flex items-center justify-center gap-1 transition-colors ${card.btnClass}`}
                      >
                        {t("result_download")}
                      </a>
                      <button
                        onClick={() => card.data.success && handleShare(card.data.imageUrl, usedLabel)}
                        className="bg-white border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 text-slate-600 text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1 transition-colors"
                      >
                        {t("result_share")}
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="w-full flex-grow flex flex-col items-center justify-center p-6 border-2 border-dashed border-rose-100 rounded-xl bg-rose-50/20 text-center min-h-[250px]">
                  <svg className="w-8 h-8 text-rose-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <h4 className="text-xs font-extrabold text-rose-800 uppercase mb-1">{t("result_error")}</h4>
                  <p className="text-[11px] font-bold text-rose-600 px-2 leading-relaxed">
                    {card.data.error}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Before / After Slider */}
        {selfieBase64 && bestResult && (
          <div className="bg-slate-50/30 rounded-2xl border border-slate-100 p-6 flex flex-col items-center justify-center">
            <h4 className="text-base font-extrabold text-slate-900 tracking-tight mb-1">
              {t("compare_slider_title")}
            </h4>
            <p className="text-xs text-slate-400 mb-4">{t("compare_slider_desc")}</p>
            <div className="w-full max-w-[280px]">
              <CompareSlider
                beforeSrc={selfieBase64}
                afterSrc={bestResult.imageUrl}
                beforeLabel={t("before_label")}
                afterLabel={usedLabel}
              />
            </div>
          </div>
        )}

        {/* ────────────────── 🎁 ALL-IN-ONE PACKAGE SECTION ────────────────── */}
        <div className="relative bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white overflow-hidden shadow-2xl space-y-6">
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="absolute -top-20 -left-20 w-48 h-48 bg-indigo-500 rounded-full blur-[80px] opacity-25" />
          <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-violet-600 rounded-full blur-[80px] opacity-25" />

          {/* Package Intro */}
          <div className="relative z-10 text-center sm:text-left space-y-2">
            <h4 className="text-xl sm:text-2xl font-black tracking-tight flex items-center justify-center sm:justify-start gap-2">
              <span>🎁</span> {t("package_title")}
            </h4>
            <p className="text-xs sm:text-sm text-indigo-200 max-w-2xl font-medium">
              {t("package_desc")}
            </p>
          </div>

          {/* Custom Info & Adjustments Form */}
          <div className="relative z-10 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-5 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            {/* Left: Email Signature form */}
            <div className="space-y-4">
              <h5 className="font-bold text-indigo-300 flex items-center gap-1.5 border-b border-white/10 pb-2">
                <span>📧</span> {t("email_sig_form_title")}
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-300">{t("email_sig_name")}</label>
                  <input
                    type="text"
                    value={sigName}
                    onChange={(e) => setSigName(e.target.value)}
                    placeholder={t("email_sig_name_placeholder")}
                    className="w-full bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-400 placeholder:text-white/20 text-xs"
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[11px] font-bold text-slate-300">{t("email_sig_title")}</label>
                  <input
                    type="text"
                    value={sigTitle}
                    onChange={(e) => setSigTitle(e.target.value)}
                    placeholder={t("email_sig_title_placeholder")}
                    className="w-full bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-400 placeholder:text-white/20 text-xs"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-300">{t("email_sig_email")}</label>
                <input
                  type="email"
                  value={sigEmail}
                  onChange={(e) => setSigEmail(e.target.value)}
                  placeholder={t("email_sig_email_placeholder")}
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-400 placeholder:text-white/20 text-xs"
                />
              </div>
            </div>

            {/* Right: Background Remover sliders */}
            <div className="space-y-4">
              <h5 className="font-bold text-indigo-300 flex items-center gap-1.5 border-b border-white/10 pb-2">
                <span>✂️</span> {t("package_item_bg_removed")}
              </h5>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-medium">{t("bg_remove_threshold")}</span>
                  <span className="text-indigo-400 font-bold">{bgTolerance}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={bgTolerance}
                  onChange={(e) => setBgTolerance(Number(e.target.value))}
                  className="w-full accent-indigo-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                />
                <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                  {t("bg_remove_desc")}
                </p>
              </div>
            </div>
          </div>

          {/* Main Action: Download ZIP */}
          <div className="relative z-10 flex flex-col sm:flex-row gap-3 items-center justify-between bg-indigo-950/40 border border-indigo-800/30 p-4 rounded-2xl">
            <div className="text-center sm:text-left space-y-1">
              <p className="text-xs font-semibold text-indigo-300">총 19개의 가공 파일 원클릭 인스턴트 다운로드</p>
              <p className="text-[10px] text-slate-400 font-medium">* LinkedIn, 이력서, 여권, 이메일서명, 원형, 배경투명, 인화시트 3종, SNS 10종 포함</p>
            </div>
            <button
              onClick={handleDownloadAllPack}
              disabled={isDownloadingAll || isPackGenerating}
              className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 disabled:from-slate-700 disabled:to-slate-800 text-white font-extrabold text-xs sm:text-sm py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-500/20 active:scale-[0.98]"
            >
              {isDownloadingAll ? (
                <>
                  <span className="w-4.5 h-4.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                  {t("package_download_all_loading")}
                </>
              ) : (
                <>
                  <span>🎁</span>
                  {t("package_download_all")}
                </>
              )}
            </button>
          </div>

          {/* Grid Layout of 8 Items */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Item 1: LinkedIn Profile */}
            <div className="bg-slate-900/60 rounded-xl border border-white/5 p-4 flex flex-col items-center justify-between text-center space-y-3">
              <div className="space-y-1">
                <span className="text-xs font-bold text-indigo-400">{t("package_item_linkedin")}</span>
                <p className="text-[10px] text-slate-400 font-medium leading-tight">{t("package_item_linkedin_desc")}</p>
              </div>
              <div className="w-24 h-24 rounded-lg overflow-hidden border border-white/10 bg-black/20 flex items-center justify-center">
                {isPackGenerating ? (
                  <span className="w-5 h-5 rounded-full border-2 border-white/20 border-t-indigo-400 animate-spin" />
                ) : (
                  linkedinUrl && <img src={linkedinUrl} alt="LinkedIn preview" className="w-full h-full object-cover" />
                )}
              </div>
              <a
                href={linkedinUrl}
                download={`proshot_linkedin_${usedStyleId}.png`}
                className="w-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold py-1.5 px-3 rounded-lg text-center transition-colors"
              >
                {t("package_download_item")}
              </a>
            </div>

            {/* Item 2: Resume ID */}
            <div className="bg-slate-900/60 rounded-xl border border-white/5 p-4 flex flex-col items-center justify-between text-center space-y-3">
              <div className="space-y-1">
                <span className="text-xs font-bold text-indigo-400">{t("package_item_resume")}</span>
                <p className="text-[10px] text-slate-400 font-medium leading-tight">{t("package_item_resume_desc")}</p>
              </div>
              <div className="w-24 h-24 rounded-lg overflow-hidden border border-white/10 bg-black/20 flex items-center justify-center">
                {isPackGenerating ? (
                  <span className="w-5 h-5 rounded-full border-2 border-white/20 border-t-indigo-400 animate-spin" />
                ) : (
                  resumeUrl && <img src={resumeUrl} alt="Resume preview" className="w-full h-full object-cover" />
                )}
              </div>
              <a
                href={resumeUrl}
                download={`proshot_resume_${usedStyleId}.png`}
                className="w-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold py-1.5 px-3 rounded-lg text-center transition-colors"
              >
                {t("package_download_item")}
              </a>
            </div>

            {/* Item 3: Passport/Visa Cut */}
            <div className="bg-slate-900/60 rounded-xl border border-white/5 p-4 flex flex-col items-center justify-between text-center space-y-3">
              <div className="space-y-1">
                <span className="text-xs font-bold text-indigo-400">{t("package_item_passport_visa")}</span>
                <p className="text-[10px] text-slate-400 font-medium leading-tight">{t("package_item_passport_visa_desc")}</p>
              </div>
              <div className="w-24 h-24 rounded-lg overflow-hidden border border-white/10 bg-black/20 flex items-center justify-center">
                {isPackGenerating ? (
                  <span className="w-5 h-5 rounded-full border-2 border-white/20 border-t-indigo-400 animate-spin" />
                ) : (
                  passportUrl && <img src={passportUrl} alt="Passport preview" className="w-full h-full object-cover" />
                )}
              </div>
              <a
                href={passportUrl}
                download={`proshot_passport_${usedStyleId}.png`}
                className="w-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold py-1.5 px-3 rounded-lg text-center transition-colors"
              >
                {t("package_download_item")}
              </a>
            </div>

            {/* Item 4: Email Signature Card */}
            <div className="bg-slate-900/60 rounded-xl border border-white/5 p-4 flex flex-col items-center justify-between text-center space-y-3">
              <div className="space-y-1">
                <span className="text-xs font-bold text-indigo-400">{t("package_item_email_sig")}</span>
                <p className="text-[10px] text-slate-400 font-medium leading-tight">{t("package_item_email_sig_desc")}</p>
              </div>
              <div className="w-24 h-12 rounded-lg overflow-hidden border border-white/10 bg-black/20 flex items-center justify-center">
                {isPackGenerating ? (
                  <span className="w-5 h-5 rounded-full border-2 border-white/20 border-t-indigo-400 animate-spin" />
                ) : (
                  emailSigUrl && <img src={emailSigUrl} alt="Email signature preview" className="w-full h-full object-cover" />
                )}
              </div>
              <a
                href={emailSigUrl}
                download={`proshot_email_signature_${usedStyleId}.png`}
                className="w-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold py-1.5 px-3 rounded-lg text-center transition-colors"
              >
                {t("package_download_item")}
              </a>
            </div>

            {/* Item 5: Circle Messenger Profile */}
            <div className="bg-slate-900/60 rounded-xl border border-white/5 p-4 flex flex-col items-center justify-between text-center space-y-3">
              <div className="space-y-1">
                <span className="text-xs font-bold text-indigo-400">{t("package_item_circle")}</span>
                <p className="text-[10px] text-slate-400 font-medium leading-tight">{t("package_item_circle_desc")}</p>
              </div>
              <div className="w-24 h-24 rounded-lg overflow-hidden border border-white/10 bg-black/20 flex items-center justify-center">
                {isPackGenerating ? (
                  <span className="w-5 h-5 rounded-full border-2 border-white/20 border-t-indigo-400 animate-spin" />
                ) : (
                  circleUrl && <img src={circleUrl} alt="Circle preview" className="w-full h-full object-cover" />
                )}
              </div>
              <a
                href={circleUrl}
                download={`proshot_circle_profile_${usedStyleId}.png`}
                className="w-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold py-1.5 px-3 rounded-lg text-center transition-colors"
              >
                {t("package_download_item")}
              </a>
            </div>

            {/* Item 6: BG Removed PNG */}
            <div className="bg-slate-900/60 rounded-xl border border-white/5 p-4 flex flex-col items-center justify-between text-center space-y-3">
              <div className="space-y-1">
                <span className="text-xs font-bold text-indigo-400">{t("package_item_bg_removed")}</span>
                <p className="text-[10px] text-slate-400 font-medium leading-tight">{t("package_item_bg_removed_desc")}</p>
              </div>
              <div className="w-24 h-24 rounded-lg overflow-hidden border border-white/10 bg-[url('/images/grid_pattern.png')] bg-repeat bg-[size:10px_10px] bg-black/40 flex items-center justify-center">
                {isPackGenerating ? (
                  <span className="w-5 h-5 rounded-full border-2 border-white/20 border-t-indigo-400 animate-spin" />
                ) : (
                  bgRemovedUrl && <img src={bgRemovedUrl} alt="BG removed preview" className="w-full h-full object-cover" />
                )}
              </div>
              <a
                href={bgRemovedUrl}
                download={`proshot_cutout_${usedStyleId}.png`}
                className="w-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold py-1.5 px-3 rounded-lg text-center transition-colors"
              >
                {t("package_download_item")}
              </a>
            </div>

            {/* Item 7: 4x6 Photo Print Sheet */}
            <div className="bg-slate-900/60 rounded-xl border border-white/5 p-4 flex flex-col items-center justify-between text-center space-y-3">
              <div className="space-y-1 w-full">
                <span className="text-xs font-bold text-indigo-400">{t("package_item_sheet")}</span>
                <p className="text-[10px] text-slate-400 font-medium leading-tight mb-2">{t("package_item_sheet_desc")}</p>
                <select
                  value={printSizeId}
                  onChange={(e) => setPrintSizeId(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white text-[10px] rounded p-1 mb-1 focus:outline-none focus:border-indigo-400 font-semibold"
                >
                  {PRINT_SIZES.map((size) => (
                    <option key={size.id} value={size.id} className="bg-slate-900 text-white font-semibold">
                      {t(size.labelKey)} ({t(size.noteKey)})
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleSingleSheetDownload}
                disabled={isSheetGenerating}
                className="w-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold py-1.5 px-3 rounded-lg text-center transition-colors flex items-center justify-center gap-1"
              >
                {isSheetGenerating ? (
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                ) : (
                  t("package_download_item")
                )}
              </button>
            </div>

            {/* Item 8: 10 SNS Sizes */}
            <div className="bg-slate-900/60 rounded-xl border border-white/5 p-4 flex flex-col items-center justify-between text-center space-y-3">
              <div className="space-y-1">
                <span className="text-xs font-bold text-indigo-400">{t("package_item_sns_all")}</span>
                <p className="text-[10px] text-slate-400 font-medium leading-tight">{t("package_item_sns_all_desc")}</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-1 max-w-[120px] opacity-70">
                {["📸", "👔", "📄", "🛂", "👰‍♀️", "🏡", "🧸", "💖", "🕯️", "⚡"].map((emoji, idx) => (
                  <span key={idx} className="text-xs bg-white/5 p-1 rounded-md" title={`SNS layout ${idx+1}`}>{emoji}</span>
                ))}
              </div>
              <button
                onClick={handleSnsBundleDownload}
                className="w-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold py-1.5 px-3 rounded-lg text-center transition-colors"
              >
                {t("package_download_item")}
              </button>
            </div>

          </div>
        </div>

        {error && (
          <div className="flex items-center gap-1.5 text-xs font-bold text-rose-500 bg-rose-50/50 border border-rose-100 p-2.5 rounded-xl">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 border-t border-slate-100 pt-6">
          <button
            onClick={resetForNewStyle}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-8 rounded-xl transition-all duration-200 active:scale-[0.98] text-sm flex items-center justify-center gap-2"
          >
            {t("result_retry_same")}
          </button>
          <button
            onClick={resetAll}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 px-8 rounded-xl transition-all duration-200 active:scale-[0.98] text-sm"
          >
            {t("result_retry_new")}
          </button>
        </div>
      </div>
    );
  }

  // ─────────────────────────── 3. Form View ───────────────────────────
  return (
    <div className="w-full max-w-xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-xl shadow-slate-200/50">
      {/* File Upload Dropzone */}
      <div className="mb-6">
        <label className="block text-sm font-bold text-slate-700 mb-2">{t("upload_label")}</label>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />

        <div
          onClick={triggerFileInput}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 min-h-[190px] ${
            isDragging
              ? "border-indigo-600 bg-indigo-50/20"
              : selfieBase64
              ? "border-emerald-200 bg-emerald-50/5"
              : "border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/5"
          }`}
        >
          {selfieBase64 ? (
            <div className="w-full flex flex-col items-center justify-center">
              <div className="relative w-28 h-28 rounded-xl overflow-hidden shadow-md border-2 border-white ring-4 ring-emerald-500/10 mb-3 group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selfieBase64}
                  alt="Selfie Preview"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={handleRemove}
                  className="absolute inset-0 bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  title="Remove Photo"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
              <p className="text-xs font-semibold text-slate-500 truncate max-w-xs mb-1">{fileName}</p>
              <button
                onClick={handleRemove}
                className="text-xs font-bold text-rose-500 hover:text-rose-600 underline underline-offset-2"
              >
                {t("upload_change")}
              </button>
            </div>
          ) : (
            <div className="text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 mb-3 shadow-inner">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-sm font-bold text-slate-800 mb-1">
                {t("upload_drag_drop")}
              </p>
              <p className="text-xs text-slate-400 mb-2">
                {t("upload_click_drag")}
              </p>
              <p className="text-[11px] font-medium text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                {t("upload_formats")}
              </p>
            </div>
          )}
        </div>

        {error && (
          <div className="mt-2.5 flex items-center gap-1.5 text-xs font-bold text-rose-500 bg-rose-50/50 border border-rose-100 p-2.5 rounded-xl animate-shake">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Category Tabs */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <label className="block text-sm font-bold text-slate-700">{t("style_select_title")}</label>
          <button
            onClick={pickRandomStyle}
            className="text-[11px] font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 px-2.5 py-1 rounded-full transition-colors flex items-center gap-1"
          >
            {t("style_random_btn")}
          </button>
        </div>
        <div className="grid grid-cols-3 gap-1.5 bg-slate-100/70 p-1.5 rounded-2xl">
          {CATEGORIES.map((cat) => {
            const isActive = category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => selectCategory(cat.id)}
                className={`rounded-xl py-2 px-1 text-center transition-all ${
                  isActive
                    ? "bg-white text-slate-900 shadow-sm font-extrabold"
                    : "text-slate-500 hover:text-slate-700 font-bold"
                }`}
              >
                <span className="block text-base leading-none mb-1">{cat.emoji}</span>
                <span className="block text-[11px] tracking-tight">{t(cat.labelKey)}</span>
              </button>
            );
          })}
        </div>
        <p className="text-[11px] text-slate-400 font-semibold mt-2 pl-1">
          {t(CATEGORIES.find((c) => c.id === category)?.descriptionKey || "category_business_id_desc")}
        </p>
      </div>

      {/* Style Picker or Custom Prompt */}
      <div className="mb-6">
        {selectedStyleId === "custom" ? (
          <div>
            <textarea
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              maxLength={500}
              rows={3}
              placeholder={t("custom_placeholder")}
              className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/40 p-4 text-sm text-slate-700 placeholder:text-slate-300 focus:border-indigo-500 focus:bg-white focus:outline-none transition-colors resize-none"
            />
            <div className="flex justify-between items-center mt-1.5 px-1">
              <p className="text-[11px] text-slate-400 font-medium">
                {t("custom_desc")}
              </p>
              <span className="text-[11px] text-slate-300 font-bold">{customPrompt.length}/500 {t("custom_length")}</span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {stylesInCategory.map((style) => {
              const isSelected = selectedStyleId === style.id;
              return (
                <div
                  key={style.id}
                  onClick={() => setSelectedStyleId(style.id)}
                  className={`flex flex-col items-center text-center p-3 rounded-2xl cursor-pointer transition-all duration-300 border-2 select-none ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50/20 text-indigo-700 font-bold shadow-md shadow-indigo-500/5"
                      : "border-slate-100 bg-slate-50/30 text-slate-600 hover:border-slate-200 hover:bg-slate-50/80"
                  }`}
                >
                  <span className="text-2xl mb-1.5">{style.emoji}</span>
                  <span className="text-xs sm:text-[13px] font-bold tracking-tight mb-0.5 leading-tight">
                    {t(style.labelKey)}
                  </span>
                  <span
                    className={`text-[9px] font-medium leading-tight ${
                      isSelected ? "text-indigo-500/90" : "text-slate-400"
                    }`}
                  >
                    {t(style.descriptionKey)}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Background Color Picker (ID/Resume/Visa photos only) */}
      {selectedStyle?.supportsBgColor && (
        <div className="mb-6">
          <label className="block text-sm font-bold text-slate-700 mb-2.5">{t("bg_color_title")}</label>
          <div className="flex gap-2.5">
            {BG_COLORS.map((bg) => {
              const isSelected = bgColor === bg.id;
              return (
                <button
                  key={bg.id}
                  onClick={() => setBgColor(bg.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all text-xs font-bold ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50/30 text-indigo-700"
                      : "border-slate-100 bg-slate-50/30 text-slate-500 hover:border-slate-200"
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-slate-200 shadow-inner"
                    style={{ backgroundColor: bg.swatch }}
                  />
                  {t(bg.labelKey)}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={!selfieBase64}
        className="w-full relative group inline-flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-white font-bold text-base py-4 px-6 rounded-2xl transition-all duration-300 shadow-lg shadow-slate-900/10 hover:shadow-xl hover:shadow-indigo-500/15 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed disabled:shadow-none overflow-hidden active:scale-[0.98] disabled:active:scale-100"
      >
        <span className="relative z-10 flex items-center gap-1.5">
          <span>
            {selectedStyle?.emoji ?? "✨"}{" "}
            {selectedStyleId === "custom" ? t("custom_style_label") : (selectedStyle ? t(selectedStyle.labelKey) : "")} {t("submit_btn_create")}
          </span>
          <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </span>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 disabled:hidden" />
      </button>
    </div>
  );
}
