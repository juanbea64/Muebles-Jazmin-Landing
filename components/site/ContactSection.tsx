'use client';

/**
 * ContactSection · Taller Abierto
 * Formulario de contacto que arma el mensaje y abre WhatsApp con todos los datos.
 * A la izquierda, los datos del taller y los canales directos.
 */

import { useState, type FormEvent } from 'react';
import {
  BUSINESS_ADDRESS,
  BUSINESS_CITY,
  BUSINESS_COVERAGE,
  BUSINESS_HOURS,
  WHATSAPP_DEFAULT_MESSAGE,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/lib/constants';
import { generateWhatsAppURL } from '@/lib/whatsapp';
import styles from './ContactSection.module.css';

interface FormState {
  nombre: string;
  telefono: string;
  email: string;
  tipo: string;
  mensaje: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL: FormState = {
  nombre: '',
  telefono: '',
  email: '',
  tipo: '',
  mensaje: '',
};

const TIPOS = [
  'Cocina integral',
  'Closet o vestidor',
  'Muro o mueble de TV',
  'Comedor o mesa',
  'Cama o cabecero',
  'Estudio u oficina',
  'Otro mueble a medida',
];

function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('57') && digits.length >= 12) return digits;
  if (digits.length === 10) return `57${digits}`;
  return digits;
}

function buildMessage(data: FormState): string {
  const lines = [
    '*Nuevo mensaje desde la web*',
    '',
    `*Nombre:* ${data.nombre}`,
    `*Teléfono:* ${data.telefono}`,
  ];
  if (data.email.trim()) lines.push(`*Email:* ${data.email.trim()}`);
  if (data.tipo) lines.push(`*Tipo de mueble:* ${data.tipo}`);
  lines.push('', '*Mensaje:*', data.mensaje);
  return lines.join('\n');
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.nombre.trim()) next.nombre = 'Cuéntanos tu nombre.';
    if (!form.telefono.trim()) {
      next.telefono = 'Necesitamos un número para contactarte.';
    } else if (normalizePhone(form.telefono).length < 10) {
      next.telefono = 'Escribe un número válido (ej. 314 201 8144).';
    }
    if (form.email.trim() && !/\S+@\S+\.\S+/.test(form.email.trim())) {
      next.email = 'El correo no parece válido.';
    }
    if (!form.mensaje.trim()) {
      next.mensaje = 'Cuéntanos qué mueble necesitas.';
    } else if (form.mensaje.trim().length < 10) {
      next.mensaje = 'Danos un poco más de detalle, por favor.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const url = generateWhatsAppURL(buildMessage(form));
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
    setForm(INITIAL);
  };

  return (
    <section className={styles.section} aria-labelledby="contact-title">
      <div className={`container ${styles.inner}`}>
        <aside className={styles.info}>
          <p className="eyebrow">Contacto</p>
          <h1 id="contact-title" className={styles.title}>
            Cuéntanos qué <em>necesitas</em>.
          </h1>
          <p className={styles.lead}>
            Escríbenos por WhatsApp o deja tus datos en el formulario. Te respondemos el
            mismo día hábil con orientación y una idea de precio.
          </p>

          <dl className={styles.details}>
            <div className={styles.detail}>
              <dt>WhatsApp</dt>
              <dd>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                  {WHATSAPP_DISPLAY} ↗
                </a>
              </dd>
            </div>
            <div className={styles.detail}>
              <dt>Teléfono</dt>
              <dd>
                <a href={`tel:+${WHATSAPP_NUMBER}`}>{WHATSAPP_DISPLAY}</a>
              </dd>
            </div>
            <div className={styles.detail}>
              <dt>Taller</dt>
              <dd>
                {BUSINESS_ADDRESS}
                <br />
                {BUSINESS_CITY}
              </dd>
            </div>
            <div className={styles.detail}>
              <dt>Horario</dt>
              <dd>{BUSINESS_HOURS}</dd>
            </div>
            <div className={styles.detail}>
              <dt>Cobertura</dt>
              <dd>{BUSINESS_COVERAGE}</dd>
            </div>
          </dl>

          <a
            href={generateWhatsAppURL(WHATSAPP_DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.waDirect}
          >
            Abrir WhatsApp directo <span aria-hidden="true">↗</span>
          </a>
        </aside>

        <div className={styles.formCard}>
          {sent && (
            <div className={styles.success} role="status">
              <span className={styles.successMark} aria-hidden="true">
                ✓
              </span>
              <div>
                <p className={styles.successTitle}>Abrimos WhatsApp con tu mensaje.</p>
                <p className={styles.successText}>
                  Si no se abrió la ventana, escríbenos al {WHATSAPP_DISPLAY}. También puedes
                  completar el formulario de nuevo.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className={styles.form}>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="contact-nombre" className={styles.label}>
                  Nombre completo *
                </label>
                <input
                  id="contact-nombre"
                  name="nombre"
                  type="text"
                  autoComplete="name"
                  className={`${styles.input} ${errors.nombre ? styles.inputError : ''}`}
                  value={form.nombre}
                  onChange={(e) => updateField('nombre', e.target.value)}
                  aria-invalid={Boolean(errors.nombre)}
                  aria-describedby={errors.nombre ? 'contact-nombre-error' : undefined}
                  placeholder="Tu nombre"
                />
                {errors.nombre && (
                  <span id="contact-nombre-error" className={styles.error}>
                    {errors.nombre}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-telefono" className={styles.label}>
                  WhatsApp o teléfono *
                </label>
                <input
                  id="contact-telefono"
                  name="telefono"
                  type="tel"
                  autoComplete="tel"
                  className={`${styles.input} ${errors.telefono ? styles.inputError : ''}`}
                  value={form.telefono}
                  onChange={(e) => updateField('telefono', e.target.value)}
                  aria-invalid={Boolean(errors.telefono)}
                  aria-describedby={errors.telefono ? 'contact-telefono-error' : undefined}
                  placeholder="314 000 0000"
                />
                {errors.telefono && (
                  <span id="contact-telefono-error" className={styles.error}>
                    {errors.telefono}
                  </span>
                )}
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="contact-email" className={styles.label}>
                  Correo electrónico <small>(opcional)</small>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="tucorreo@ejemplo.com"
                />
                {errors.email && (
                  <span id="contact-email-error" className={styles.error}>
                    {errors.email}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-tipo" className={styles.label}>
                  ¿Qué mueble necesitas?
                </label>
                <select
                  id="contact-tipo"
                  name="tipo"
                  className={styles.input}
                  value={form.tipo}
                  onChange={(e) => updateField('tipo', e.target.value)}
                >
                  <option value="">Selecciona una opción</option>
                  {TIPOS.map((tipo) => (
                    <option key={tipo} value={tipo}>
                      {tipo}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-mensaje" className={styles.label}>
                Cuéntanos del espacio o del mueble *
              </label>
              <textarea
                id="contact-mensaje"
                name="mensaje"
                rows={5}
                className={`${styles.input} ${styles.textarea} ${
                  errors.mensaje ? styles.inputError : ''
                }`}
                value={form.mensaje}
                onChange={(e) => updateField('mensaje', e.target.value)}
                aria-invalid={Boolean(errors.mensaje)}
                aria-describedby={errors.mensaje ? 'contact-mensaje-error' : undefined}
                placeholder="Medidas aproximadas, ciudad o barrio, si tienes una foto de referencia y para cuándo lo necesitas."
              />
              {errors.mensaje && (
                <span id="contact-mensaje-error" className={styles.error}>
                  {errors.mensaje}
                </span>
              )}
            </div>

            <div className={styles.actions}>
              <button type="submit" className={styles.submit}>
                Enviar por WhatsApp <span aria-hidden="true">↗</span>
              </button>
              <p className={styles.hint}>
                Al enviar se abre WhatsApp con tu mensaje listo para que lo revises y envíes.
                No guardamos tus datos en esta página.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
