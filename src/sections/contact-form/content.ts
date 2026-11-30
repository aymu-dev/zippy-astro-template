/**
 * Sample content for the contact form (the home page). Pages pass their own
 * props; these defaults only make <ContactForm /> render on its own.
 */
export interface FormCopy {
  /** Placeholder and accessible label of each field. */
  name: string;
  email: string;
  message: string;
  /** Submit button. */
  submit: string;
  /** Inline error lines. */
  nameError: string;
  emailError: string;
  messageError: string;
  /** Line shown after a valid submit. */
  success: string;
}

export const defaultTitle = ['Contact Us'];

export const defaultText =
  'Zippy hands you the blocks and parts you need to launch a polished site, product page or admin dashboard for any SaaS.';

export const defaultForm: FormCopy = {
  name: 'Name',
  email: 'Email',
  message: 'Message',
  submit: 'Send',
  nameError: 'Please enter your name.',
  emailError: 'Please enter a valid email address.',
  messageError: 'Please write a message of at least 10 characters.',
  success: 'Thanks! Your message is on its way. We will reply within one working day.',
};
