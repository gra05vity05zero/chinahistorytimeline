"use client";

// お問い合わせのメール作成ボタン。/contact#page=/events/... から来たときは、件名と本文に該当ページを入れる
// （以前のリンクの ?page= も受け付ける）
import { useEffect, useState } from "react";
import { COLORS, SITE_URL } from "@/lib/constants";

const TEXT = {
  ja: {
    subjectReport: "【誤りの報告】",
    subject: "【中国五千年史】お問い合わせ",
    body: (url) =>
      `種別（誤りの報告・ご意見・その他）：${url ? "誤りの報告" : ""}\n該当ページURL：${url}\n内容：\n\n\nお名前（任意）：\n`,
    button: "メールで送る",
    page: "対象のページ：",
  },
  en: {
    subjectReport: "[Error report] ",
    subject: "[Chinese History Timeline] Inquiry",
    body: (url) => `Type (error report / feedback / other): ${url ? "error report" : ""}\nPage URL: ${url}\nDetails:\n\n\nName (optional):\n`,
    button: "Send an email",
    page: "Page: ",
  },
};

// サイト内のパスだけを受け付ける（"//example.com" のような外部URLや長すぎる値は捨てる）
function safePath(value) {
  if (!value || value.length > 300 || !value.startsWith("/") || value.startsWith("//")) return "";
  return value;
}

function readable(value) {
  try {
    return decodeURI(value);
  } catch {
    return value;
  }
}

export default function ContactMail({ email, lang = "ja" }) {
  const t = TEXT[lang];
  const [page, setPage] = useState("");
  useEffect(() => {
    const read = () => {
      const fromHash = new URLSearchParams(window.location.hash.slice(1)).get("page");
      setPage(safePath(fromHash ?? new URLSearchParams(window.location.search).get("page")));
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const url = page ? `${SITE_URL}${page}` : "";
  const subject = page ? `${t.subjectReport}${readable(page)}` : t.subject;
  const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(t.body(url && readable(url)))}`;
  return (
    <div className="flex flex-col items-start gap-3">
      {page && (
        <p style={{ fontSize: 13, color: COLORS.inkSoft, wordBreak: "break-all" }}>
          {t.page}
          <a href={page} style={{ color: COLORS.vermilion }}>
            {readable(url)}
          </a>
        </p>
      )}
      <a
        href={href}
        className="inline-flex items-center justify-center"
        style={{ fontSize: 14, fontWeight: 700, color: "#fff", backgroundColor: COLORS.vermilion, padding: "10px 22px", textDecoration: "none" }}
      >
        {t.button}
      </a>
    </div>
  );
}
