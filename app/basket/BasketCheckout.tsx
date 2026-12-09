"use client";

import { useState, type FormEvent } from "react";
import { Calendar, MonthPicker } from "../plan-your-trip/configurator";
import { useSiteLang } from "../siteLang";
import { experienceStock } from "../stock/slots";
import { EXPERIENCES_HREF, basketCopy } from "./copy";
import { extraFieldsFor } from "./fields";
import { experienceById } from "./lookup";
import { clearBasket, removeFromBasket, updateBasket, useBasket, type BasketLine } from "./store";
import { submitExperienceRequest, type RequestLine } from "./submit";

function showDate(iso: string, lang: "en" | "it") {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

function showPeriod(period: string, lang: "en" | "it") {
  return period.split(",").map((part) => part.trim()).filter(Boolean).map((key) => {
    const [y, m] = key.split("-").map(Number);
    if (!y || !m) return key;
    return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
  }).join(", ");
}

type Form = { name: string; email: string; phone: string; country: string; channel: "" | "email" | "phone" | "whatsapp"; notes: string; privacy: boolean };
const emptyForm = (): Form => ({ name: "", email: "", phone: "", country: "", channel: "", notes: "", privacy: false });

export function BasketCheckout() {
  const lang = useSiteLang();
  const t = basketCopy(lang);
  const lines = useBasket();
  const [form, setForm] = useState<Form>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<RequestLine[] | null>(null);
  const [picker, setPicker] = useState<{ id: string; kind: "date" | "period" } | null>(null);

  const clearError = (...keys: string[]) => setErrors((current) => {
    const next = { ...current };
    keys.forEach((key) => delete next[key]);
    delete next.form;
    return next;
  });
  const patch = (next: Partial<Form>) => {
    setForm((current) => ({ ...current, ...next }));
    clearError(...Object.keys(next));
  };
  const setLine = (id: string, next: Partial<BasketLine>) => {
    updateBasket(id, next);
    if (next.date || next.period) clearError(id);
    if (next.answers) clearError(...Object.keys(next.answers).map((key) => `${id}-${key}`));
  };

  const message = (code: string) => {
    if (code === "date") return t.needDate;
    if (code === "people") return t.needPeople;
    if (code === "extra") return t.needExtra;
    if (code === "name") return t.needName;
    if (code === "email") return t.needEmail;
    if (code === "phone") return t.needPhone;
    if (code === "channel") return t.needChannel;
    if (code === "privacy") return t.needPrivacy;
    if (code === "gone") return t.needGone;
    if (code === "fail") return t.fail;
    return t.needBasket;
  };

  const buildLines = (): RequestLine[] => lines.map((line) => {
    const item = experienceById(line.id, lang);
    const answers = extraFieldsFor(line.id).map((field) => {
      const value = line.answers[field.id] || "";
      const option = field.options.find((entry) => entry.value === value);
      return { id: field.id, label: lang === "it" ? field.label.it : field.label.en, value: option ? (lang === "it" ? option.it : option.en) : value };
    });
    return {
      id: line.id,
      title: item?.title || "",
      page: item?.page || "",
      date: line.date,
      period: line.period,
      people: line.people,
      answers,
    };
  });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const nextErrors: Record<string, string> = {};
    lines.forEach((line) => {
      if (!line.date && !line.period) nextErrors[line.id] = t.needDate;
      for (const field of extraFieldsFor(line.id)) {
        if (!(line.answers[field.id] || "").trim()) nextErrors[`${line.id}-${field.id}`] = t.needExtra;
      }
    });
    if (!form.name.trim()) nextErrors.name = t.needName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) nextErrors.email = t.needEmail;
    if (!form.channel) nextErrors.channel = t.needChannel;
    if ((form.channel === "phone" || form.channel === "whatsapp") && form.phone.replace(/\D/g, "").length < 6) nextErrors.phone = t.needPhone;
    if (!form.privacy) nextErrors.privacy = t.needPrivacy;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length || !lines.length) return;
    const requestLines = buildLines();
    setSending(true);
    const result = await submitExperienceRequest({ ...form, lang, lines: requestLines });
    setSending(false);
    if (!result.ok) {
      setErrors({ form: message(result.error) });
      return;
    }
    setSent(requestLines);
    clearBasket();
  };

  const head = (
    <header className="xb-head">
      <a className="xb-logo" href="/"><img src="/sardinia-logo.webp" alt="Sardinia Discovery Travels" /></a>
    </header>
  );

  if (sent) {
    return (
      <div className="xb-page">
        {head}
        <div className="xb-thanks">
          <span className="xb-thanks-mark" aria-hidden="true">✓</span>
          <h1>{t.thanks}</h1>
          <p>{t.thanksSub}</p>
          <p>{t.thanksClear}</p>
          <ul>
            {sent.map((line) => (
              <li key={line.id}>
                <strong>{line.title}</strong>
                <span>{[line.date ? showDate(line.date, lang) : "", line.period ? showPeriod(line.period, lang) : "", `${line.people}`].filter(Boolean).join(" · ")}</span>
              </li>
            ))}
          </ul>
          <div>
            <a className="xb-primary" href={EXPERIENCES_HREF}>{t.more}</a>
            <a className="xb-text" href="/">{t.home}</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="xb-page">
      {head}
      <div className="xb-wrap">
        <h1>{t.title}</h1>
        <p className="xb-intro">{t.intro}</p>
        {lines.length === 0 ? (
          <div className="xb-empty xb-empty-page">
            <p>{t.emptyTitle}</p>
            <p>{t.emptyText}</p>
            <a className="xb-primary" href={EXPERIENCES_HREF}>{t.explore}</a>
          </div>
        ) : (
          <form className="xb-form" onSubmit={onSubmit} noValidate>
            <div className="xb-grid">
              <section className="xb-col xb-exps" aria-label={t.experiences}>
                {lines.map((line) => {
                  const item = experienceById(line.id, lang);
                  const src = item ? (item.image || experienceStock(item.title)) : "";
                  const fields = extraFieldsFor(line.id);
                  return (
                    <article key={line.id} className="xb-exp">
                      {src ? <img src={src} alt="" /> : <span className="xb-exp-ph" />}
                      <div>
                        <div className="xb-exp-top">
                          <div>
                            <h2>{item?.title || t.unavailable}</h2>
                            {item && <p>{[item.category, item.location].filter(Boolean).join(" · ")}</p>}
                          </div>
                          <button type="button" className="xb-remove" aria-label={`${t.remove} ${item?.title || ""}`} onClick={() => removeFromBasket(line.id)}>
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /></svg>
                          </button>
                        </div>
                        {item && (
                          <div className="xb-exp-controls">
                            <button type="button" className="xb-chip" onClick={() => setPicker(picker?.id === line.id && picker.kind === "date" ? null : { id: line.id, kind: "date" })}>{line.date ? showDate(line.date, lang) : t.date}</button>
                            <button type="button" className="xb-chip" onClick={() => setPicker(picker?.id === line.id && picker.kind === "period" ? null : { id: line.id, kind: "period" })}>{line.period ? showPeriod(line.period, lang) : t.period}</button>
                            <span className="xb-people" role="group" aria-label={t.people}>
                              <span className="xb-people-label">{t.people}</span>
                              <button type="button" aria-label={`${t.people} −`} disabled={line.people <= 1} onClick={() => setLine(line.id, { people: line.people - 1 })}>−</button>
                              <span>{line.people}</span>
                              <button type="button" aria-label={`${t.people} +`} disabled={line.people >= 30} onClick={() => setLine(line.id, { people: line.people + 1 })}>+</button>
                            </span>
                          </div>
                        )}
                        {picker?.id === line.id && item && (
                          <div className="xb-pop">
                            {picker.kind === "date" ? (
                              <Calendar lang={lang} mode="single" start={line.date} end="" onChange={(value) => { setLine(line.id, { date: value }); setPicker(null); }} />
                            ) : (
                              <>
                                <MonthPicker lang={lang} value={line.period} onChange={(value) => setLine(line.id, { period: value })} />
                                <button type="button" className="xb-text" onClick={() => setPicker(null)}>{t.done}</button>
                              </>
                            )}
                          </div>
                        )}
                        {fields.map((field) => (
                          <label key={field.id} className="xb-field">
                            <span>{lang === "it" ? field.label.it : field.label.en}</span>
                            <select value={line.answers[field.id] || ""} onChange={(e) => setLine(line.id, { answers: { ...line.answers, [field.id]: e.target.value } })}>
                              <option value="">{t.choose}</option>
                              {field.options.map((option) => <option key={option.value} value={option.value}>{lang === "it" ? option.it : option.en}</option>)}
                            </select>
                            {errors[`${line.id}-${field.id}`] && <small>{errors[`${line.id}-${field.id}`]}</small>}
                          </label>
                        ))}
                        {errors[line.id] && <small className="xb-err">{errors[line.id]}</small>}
                      </div>
                    </article>
                  );
                })}
              </section>
              <section className="xb-col xb-contact">
                <h2 className="xb-h">{t.contact}</h2>
                <div className="xb-fields">
                  <label className="xb-field"><span>{t.name} *</span><input autoComplete="name" value={form.name} onChange={(e) => patch({ name: e.target.value })} />{errors.name && <small>{errors.name}</small>}</label>
                  <label className="xb-field"><span>{t.email} *</span><input type="email" autoComplete="email" value={form.email} onChange={(e) => patch({ email: e.target.value })} />{errors.email && <small>{errors.email}</small>}</label>
                  <label className="xb-field"><span>{t.phone}</span><input type="tel" autoComplete="tel" value={form.phone} onChange={(e) => patch({ phone: e.target.value })} />{errors.phone && <small>{errors.phone}</small>}</label>
                  <label className="xb-field"><span>{t.country}</span><input autoComplete="country-name" value={form.country} onChange={(e) => patch({ country: e.target.value })} /></label>
                </div>
                <h2 className="xb-h">{t.channel} *</h2>
                <div className="xb-channels" role="radiogroup" aria-label={t.channel}>
                  {(["email", "phone", "whatsapp"] as const).map((id) => (
                    <button key={id} type="button" role="radio" aria-checked={form.channel === id} className={`xb-channel${form.channel === id ? " is-on" : ""}`} onClick={() => patch({ channel: id })}>
                      <span>{id === "email" ? t.channelEmail : id === "phone" ? t.channelPhone : t.channelWhatsapp}</span>
                      <i />
                    </button>
                  ))}
                </div>
                {errors.channel && <small className="xb-err">{errors.channel}</small>}
              </section>
              <aside className="xb-col xb-side">
                <h2>{t.summary}</h2>
                <p className="xb-side-count"><span>{t.experiences}</span><strong>{lines.length}</strong></p>
                <ul>
                  {lines.map((line) => {
                    const item = experienceById(line.id, lang);
                    const bits = [line.date ? showDate(line.date, lang) : "", line.period ? showPeriod(line.period, lang) : ""].filter(Boolean);
                    const extras = extraFieldsFor(line.id).flatMap((field) => {
                      const value = line.answers[field.id];
                      if (!value) return [];
                      const option = field.options.find((entry) => entry.value === value);
                      return [`${lang === "it" ? field.label.it : field.label.en}: ${option ? (lang === "it" ? option.it : option.en) : value}`];
                    });
                    return (
                      <li key={line.id}>
                        <strong>{item?.title || t.unavailable}</strong>
                        {bits.length > 0 && <span>{bits.join(", ")}</span>}
                        <span>{t.people}: {line.people}</span>
                        {extras.map((extra) => <span key={extra}>{extra}</span>)}
                      </li>
                    );
                  })}
                </ul>
                {form.channel && <p className="xb-side-count"><span>{t.method}</span><strong>{form.channel === "email" ? t.channelEmail : form.channel === "phone" ? t.channelPhone : t.channelWhatsapp}</strong></p>}
                <p className="xb-request"><strong>{t.request}</strong> {t.requestSub}</p>
                <label className="xb-field xb-notes"><span>{t.notes}</span><textarea rows={3} placeholder={t.notesPh} value={form.notes} onChange={(e) => patch({ notes: e.target.value })} /></label>
              </aside>
            </div>
            <div className="xb-bar">
              <label className="xb-privacy"><input type="checkbox" checked={form.privacy} onChange={(e) => patch({ privacy: e.target.checked })} /><span>{t.privacy}</span></label>
              {errors.privacy && <small className="xb-err">{errors.privacy}</small>}
              {errors.form && <p role="alert">{errors.form}</p>}
              <div className="xb-bar-actions">
                <a className="xb-text" href={EXPERIENCES_HREF}>{t.browse}</a>
                <button type="submit" className="xb-primary" disabled={sending}>{sending ? t.sending : `${t.send} →`}</button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
