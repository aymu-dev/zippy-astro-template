import { useEffect, type RefObject } from 'react';

/** True when the text looks like an email address. */
const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/**
 * Demo contact form, run once by DemoForm.tsx on the section root
 * (`ref.current.closest('[data-section]')`). It never sends anything:
 * - on submit it checks every `[data-field]` input (required; `type="email"`
 *   must look like an address; `data-min` sets a minimum length), writes
 *   `aria-invalid` on each field and shows or hides its error line
 *   (`[data-error="<name>"]`, referenced by the field's `aria-describedby`);
 * - with errors, focus moves to the first invalid field;
 * - without errors, the form is reset and the `[data-success]` status line
 *   is shown (it is a polite live region, so screen readers announce it);
 * - typing in a field clears its error and hides the success line.
 */
export function useDemoForm(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    const form = root?.querySelector<HTMLFormElement>('form');
    if (!root || !form) return;
    const controller = new AbortController();
    const { signal } = controller;
    const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-field]')];
    const success = root.querySelector<HTMLElement>('[data-success]');
    const errorOf = (field: HTMLInputElement | HTMLTextAreaElement) => root.querySelector<HTMLElement>(`[data-error="${field.name}"]`);

    const check = (field: HTMLInputElement | HTMLTextAreaElement) => {
      const value = field.value.trim();
      const min = Number(field.dataset.min ?? 0);
      const valid = value.length > 0 && value.length >= min && (field.type !== 'email' || isEmail(value));
      field.setAttribute('aria-invalid', String(!valid));
      const error = errorOf(field);
      if (error) error.hidden = valid;
      return valid;
    };

    form.noValidate = true;
    form.addEventListener(
      'submit',
      (event) => {
        event.preventDefault();
        const invalid = fields.filter((field) => !check(field));
        if (invalid.length) {
          if (success) success.hidden = true;
          invalid[0].focus();
          return;
        }
        form.reset();
        fields.forEach((field) => field.removeAttribute('aria-invalid'));
        if (success) success.hidden = false;
      },
      { signal },
    );
    fields.forEach((field) =>
      field.addEventListener(
        'input',
        () => {
          if (success) success.hidden = true;
          if (field.getAttribute('aria-invalid') === 'true') check(field);
        },
        { signal },
      ),
    );
    return () => controller.abort();
  }, [ref]);
}
