"use client";
import { useEffect } from "react";

/* 日本語の文節改行エンジン（signal-arc-design SKILL.md の内蔵版）
   句読点・助詞の直後だけに改行可能点 <wbr> を入れ、語中の改行を防ぐ。 */
const BREAK_AFTER = "、。，．！？・）」』】〕｝〉》";
const PARTICLE = "をにはがでとへやのかねばもろ";

function withBreaks(text: string) {
  const frag = document.createDocumentFragment();
  let buf = "";
  const flush = () => { if (buf) { frag.appendChild(document.createTextNode(buf)); buf = ""; } };
  for (let i = 0; i < text.length; i++) {
    const ch = text.charAt(i), next = text.charAt(i + 1) || "";
    buf += ch;
    let brk = false;
    if (BREAK_AFTER.includes(ch)) brk = true;
    else if (PARTICLE.includes(ch) && next && !PARTICLE.includes(next) && !BREAK_AFTER.includes(next)) brk = true;
    if (brk) { flush(); frag.appendChild(document.createElement("wbr")); }
  }
  flush();
  return frag;
}

function proc(el: HTMLElement) {
  if (el.dataset.pb) return;
  el.dataset.pb = "1";
  el.style.wordBreak = "keep-all";
  el.style.overflowWrap = "anywhere";
  Array.from(el.childNodes).forEach((node) => {
    if (node.nodeType === 3 && node.nodeValue && node.nodeValue.trim()) {
      el.replaceChild(withBreaks(node.nodeValue), node);
    }
  });
}

export default function PhraseBreak() {
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("main p, main li, main h3, main .sa-step span").forEach((el) => {
      if (el.querySelector(".pw")) return;
      proc(el);
    });
  }, []);
  return null;
}
