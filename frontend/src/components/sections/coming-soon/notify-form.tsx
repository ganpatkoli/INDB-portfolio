import { useActionState } from "react";
import { subscribe } from "@/lib/form-actions";
import { initialSubscribeState } from "@/lib/subscribe-state";

interface NotifyFormProps {
  label: string;
  placeholder: string;
  button: string;
  success: string;
}

export function NotifyForm({ label, placeholder, button, success }: NotifyFormProps) {
  const [state, formAction, pending] = useActionState(subscribe, initialSubscribeState);

  if (state.status === "success") {
    return (
      <p className="cs-soon__done" role="status">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
          <circle cx="14" cy="14" r="13" stroke="currentColor" strokeWidth="1.5" />
          <path
            className="cs-soon__tick"
            d="M8 14.5l4 4 8-9"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {success}
      </p>
    );
  }

  return (
    <form className="cs-soon__form" action={formAction} noValidate>
      <label className="cs-soon__field" htmlFor="soon-email">
        <span className="cs-soon__field-label">{label}</span>
        <input
          id="soon-email"
          className="cs-soon__input"
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          maxLength={254}
          placeholder={placeholder}
          defaultValue={state.email}
          required
          aria-invalid={state.emailError ? true : undefined}
          aria-describedby="soon-email-message"
        />
      </label>
      <button className="cs-soon__submit" type="submit" disabled={pending}>
        <span className="cs-soon__sr">{pending ? "Sending" : button}</span>
        <svg width="26" height="26" viewBox="0 0 13 13" fill="none" aria-hidden>
          <path
            d="M12.4668 1.15095V8.91349C12.4668 9.19573 12.238 9.42455 11.9557 9.42455C11.6735 9.42455 11.4447 9.19573 11.4447 8.91349V2.38484L1.33926 12.4902C1.23944 12.59 1.10868 12.6399 0.977875 12.6399C0.84707 12.6399 0.716312 12.59 0.616492 12.4902C0.416898 12.2907 0.416898 11.967 0.616492 11.7675L10.7219 1.662H4.1932C3.91096 1.662 3.68214 1.43318 3.68214 1.15095C3.68214 0.868713 3.91096 0.639893 4.1932 0.639893H11.9557C12.238 0.639869 12.4668 0.868713 12.4668 1.15095Z"
            fill="currentColor"
          />
        </svg>
      </button>
      {/* Honeypot. Real visitors never see or fill this field. */}
      <div className="cs-soon__trap" aria-hidden="true">
        <label htmlFor="soon-website">Website</label>
        <input
          id="soon-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <p
        id="soon-email-message"
        className={`cs-soon__message${state.status === "error" ? " is-error" : ""}`}
        role={state.status === "error" ? "alert" : undefined}
      >
        {state.status === "error" ? state.message : ""}
      </p>
    </form>
  );
}
