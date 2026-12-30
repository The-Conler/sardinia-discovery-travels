"use client";

import { UiArrow, UiArrowLeft, UiCheck } from "../UiGlyph";

import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { Calendar, MonthPicker } from "../plan-your-trip/configurator";
import { useSiteLang } from "../siteLang";
import { experienceStock } from "../stock/slots";
import { EXPERIENCES_HREF, basketCopy } from "./copy";
import { extraFieldsFor } from "./fields";
import { experienceById, maxGuestsFor } from "./lookup";
import { clearBasket, removeFromBasket, updateBasket, useBasket, type BasketLine } from "./store";
import { submitExperienceRequest, type RequestLine } from "./submit";
import { tripSummary } from "./BasketChrome";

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
type DateMode = "date" | "period";
const emptyForm = (): Form => ({ name: "", email: "", phone: "", country: "", channel: "", notes: "", privacy: false });

export function BasketCheckout() {
  const lang = useSiteLang();
  const locale = lang === "it" ? "it" : "en";
  const t = basketCopy(lang);
  const lines = useBasket();
  const [form, setForm] = useState<Form>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<RequestLine[] | null>(null);
  const [modes, setModes] = useState<Record<string, DateMode>>({});
  const [dock, setDock] = useState(false);
  useEffect(() => setDock(true), []);

  useEffect(() => {
    lines.forEach((line) => {
      const max = maxGuestsFor(line.id, lang);
      if (line.people > max) updateBasket(line.id, { people: max });
    });
  }, [lines, lang]);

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
  const modeFor = (line: BasketLine): DateMode => modes[line.id] || (line.period && !line.date ? "period" : "date");
  const setMode = (line: BasketLine, mode: DateMode) => {
    setModes((current) => ({ ...current, [line.id]: mode }));
    if (mode === "date" && line.period) setLine(line.id, { period: "" });
    if (mode === "period" && line.date) setLine(line.id, { date: "" });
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
    const max = maxGuestsFor(line.id, lang);
    const answers = extraFieldsFor(line.id).map((field) => {
      const value = line.answers[field.id] || "";
      const option = field.options.find((entry) => entry.value === value);
      return { id: field.id, label: lang === "it" ? field.label.it : field.label.en, value: option ? (lang === "it" ? option.it : option.en) : value };
    });
    const known = new Set(answers.map((item) => item.id));
    for (const [id, value] of Object.entries(line.answers)) {
      if (!value.trim() || known.has(id)) continue;
      answers.push({ id, label: id, value });
    }
    return {
      id: line.id,
      title: item?.title || "",
      page: item?.page || "",
      date: line.date,
      period: line.period,
      people: Math.min(max, Math.max(1, line.people)),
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
      <a className="xb-back" href={EXPERIENCES_HREF}><UiArrowLeft /> {t.browse}</a>
    </header>
  );

  if (sent) {
    return (
      <div className="xb-page">
        {head}
        <div className="xb-thanks">
          <span className="xb-thanks-mark" aria-hidden="true"><UiCheck /></span>
          <h1>{t.thanks}</h1>
          <p>{t.thanksSub}</p>
          <p>{t.thanksClear}</p>
          <ul>
            {sent.map((line) => (
              <li key={line.id}>
                <strong>{line.title}</strong>
                <span>{[line.date ? showDate(line.date, locale) : "", line.period ? showPeriod(line.period, locale) : "", `${line.people}`].filter(Boolean).join(" · ")}</span>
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

  const summary = tripSummary(lines, locale);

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
          <form id="xb-form" className="xb-form" onSubmit={onSubmit} noValidate>
            <div className="xb-grid">
              <section className="xb-col xb-exps" aria-label={t.experiences}>
                <div className="xb-exp-list">
                {lines.map((line) => {
                  const item = experienceById(line.id, lang);
                  const src = item ? (item.image || experienceStock(item.title)) : "";
                  const fields = extraFieldsFor(line.id);
                  const max = maxGuestsFor(line.id, lang);
                  const people = Math.min(max, Math.max(1, line.people));
                  const mode = modeFor(line);
                  const capped = people >= max;
                  return (
                    <article key={line.id} className="xb-exp">
                      <div className="xb-exp-main">
                        {src ? <img src={src} alt="" /> : <span className="xb-exp-ph" />}
                        <div className="xb-exp-copy">
                          {item && <p className="xb-kicker">{[item.category, item.location].filter(Boolean).join(" · ")}</p>}
                          <h2>{item?.title || t.unavailable}</h2>
                        </div>
                        <button type="button" className="xb-remove" aria-label={`${t.remove} ${item?.title || ""}`} onClick={() => removeFromBasket(line.id)}>
                          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /></svg>
                        </button>
                      </div>
                      {item && (
                        <div className="xb-exp-controls">
                          <div className="xb-seg" role="tablist" aria-label={t.dates}>
                            <button type="button" role="tab" aria-selected={mode === "date"} className={mode === "date" ? "is-on" : ""} onClick={() => setMode(line, "date")}>{t.date}</button>
                            <button type="button" role="tab" aria-selected={mode === "period"} className={mode === "period" ? "is-on" : ""} onClick={() => setMode(line, "period")}>{t.period}</button>
                          </div>
                          <div className="xb-when">
                            {mode === "date" ? (
                              <Calendar lang={locale} mode="single" start={line.date} end="" onChange={(value) => setLine(line.id, { date: value, period: "" })} />
                            ) : (
                              <MonthPicker lang={locale} value={line.period} onChange={(value) => setLine(line.id, { period: value, date: "" })} />
                            )}
                            {(line.date || line.period) && (
                              <p className="xb-when-value">{line.date ? showDate(line.date, locale) : showPeriod(line.period, locale)}</p>
                            )}
                          </div>
                          <div className="xb-guests">
                            <span className="xb-people-label">{t.people}</span>
                            <div className="xb-stepper" role="group" aria-label={t.people}>
                              <button type="button" aria-label={`${t.people} −`} disabled={people <= 1} onClick={() => setLine(line.id, { people: people - 1 })}>−</button>
                              <span>{people}</span>
                              <button type="button" aria-label={`${t.people} +`} disabled={capped} onClick={() => setLine(line.id, { people: Math.min(max, people + 1) })}>+</button>
                            </div>
                            {capped ? <small className="xb-max">{t.maxGuests(max)}</small> : null}
                          </div>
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
                    </article>
                  );
                })}
                </div>
                <a className="xb-plan" href="/plan-your-trip?from=basket">{t.continuePlan}</a>
              </section>
              <section className="xb-col xb-panel">
                <div className="xb-summary-card" aria-label={t.summary}>
                  <h2>{t.summary}</h2>
                  <dl>
                    <div><dt>{t.selected}</dt><dd>{summary.count}</dd></div>
                    {summary.dateRange ? <div><dt>{t.dates}</dt><dd>{summary.dateRange}</dd></div> : null}
                    {summary.areas.length ? <div><dt>{t.areas}</dt><dd>{summary.areas.join(" · ")}</dd></div> : null}
                  </dl>
                </div>
                <div className="xb-contact">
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
                  <label className="xb-field xb-notes"><span>{t.notes}</span><textarea rows={4} placeholder={t.notesPh} value={form.notes} onChange={(e) => patch({ notes: e.target.value })} /></label>
                  <label className="xb-privacy"><input type="checkbox" checked={form.privacy} onChange={(e) => patch({ privacy: e.target.checked })} /><span>{t.privacy}</span></label>
                  {errors.privacy && <small className="xb-err">{errors.privacy}</small>}
                  {errors.form && <p className="xb-err" role="alert">{errors.form}</p>}
                  <div className="xb-send-desk">
                    <button type="submit" className="xb-primary" disabled={sending}>{sending ? t.sending : <>{t.send} <UiArrow /></>}</button>
                    <p className="xb-remind">{t.request}</p>
                  </div>
                </div>
              </section>
            </div>
            {dock ? createPortal(
              <div className="xb-bar">
                {errors.form && <p role="alert">{errors.form}</p>}
                <button type="submit" form="xb-form" className="xb-primary" disabled={sending}>{sending ? t.sending : <>{t.send} <UiArrow /></>}</button>
                <p className="xb-remind">{t.request}</p>
              </div>,
              document.body,
            ) : null}
          </form>
        )}
      </div>
    </div>
  );
}
