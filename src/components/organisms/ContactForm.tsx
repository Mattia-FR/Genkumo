import {
  type FormEvent,
  type InvalidEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  WEB3FORMS_ACCESS_KEY,
} from "../../data/identity";
import "./ContactForm.css";

const CONTACT_FORM_TITLE_ID = "contact-form-title";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const PROJECT_OPTIONS = [
  "Site onepage",
  "Site vitrine",
  "Site avec CMS",
  "Application web",
  "Autre / Je ne sais pas encore",
] as const;

const BUDGET_OPTIONS = [
  "700 à 1 500 €",
  "1 500 à 2 200 €",
  "2 200 à 5 000 €",
  "Plus de 5 000 €",
  "Je ne sais pas encore",
] as const;

const DELAY_OPTIONS = [
  "Dès que possible",
  "Dans les 1 à 3 mois",
  "Dans les 3 à 6 mois",
  "Plus tard",
  "Pas de date précise",
] as const;

type SubmitStatus = "idle" | "submitting" | "success" | "error";

type ContactFormProps = {
  selectedProject?: string | null;
  onPrivacy: () => void;
};

function RequiredMark() {
  return (
    <>
      {" "}
      <span aria-hidden="true">*</span>
      <span className="visually-hidden"> (obligatoire)</span>
    </>
  );
}

function ContactForm({ selectedProject = null, onPrivacy }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const projetErrorId = useId();
  const detailsErrorId = useId();
  const nameErrorId = useId();
  const emailErrorId = useId();
  const budgetId = useId();
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const detailsId = useId();

  const [status, setStatus] = useState<SubmitStatus>("idle");

  useEffect(() => {
    const dialog = formRef.current?.closest("dialog");
    if (!dialog) return;

    const syncProjectOnOpen = () => {
      if (!dialog.open) return;
      const form = formRef.current;
      if (!form) return;

      const radios = form.querySelectorAll<HTMLInputElement>(
        'input[name="projet"]',
      );
      if (selectedProject != null) {
        radios.forEach((radio) => {
          radio.checked = radio.value === selectedProject;
        });
      }

      const focusTarget =
        selectedProject != null
          ? form.querySelector<HTMLInputElement>(
              `input[name="projet"][value="${CSS.escape(selectedProject)}"]`,
            )
          : form.querySelector<HTMLInputElement>('input[name="projet"]');
      focusTarget?.focus();
    };

    const observer = new MutationObserver(syncProjectOnOpen);
    observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });

    return () => {
      observer.disconnect();
    };
  }, [selectedProject]);

  useEffect(() => {
    if (status === "success" || status === "error") {
      statusRef.current?.focus();
    }
  }, [status]);

  const syncFieldAria = (
    field: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
  ) => {
    const invalid = field.matches(":user-invalid");
    field.setAttribute("aria-invalid", invalid ? "true" : "false");

    const errorId = field.dataset.error;
    if (!errorId) return;

    const describedBy = (field.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (invalid) describedBy.push(errorId);
    if (describedBy.length) {
      field.setAttribute("aria-describedby", describedBy.join(" "));
    } else {
      field.removeAttribute("aria-describedby");
    }
  };

  const handleInvalid = (
    event: InvalidEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    syncFieldAria(event.currentTarget);
  };

  const handleBlur = (
    event: FormEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    syncFieldAria(event.currentTarget);
  };

  const handleInput = (
    event: FormEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    if (event.currentTarget.hasAttribute("aria-invalid")) {
      syncFieldAria(event.currentTarget);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setStatus("submitting");

    try {
      const formData = new FormData(form);
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        body: formData,
      });
      const data = (await response.json()) as { success?: boolean };
      setStatus(data.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="contact-form">
      <h2 className="contact-form__title" id={CONTACT_FORM_TITLE_ID}>
        Parler de mon projet
      </h2>
      <p className="contact-form__note">Le premier échange est gratuit.</p>

      {status === "success" ? (
        <p
          className="contact-form__status contact-form__status--success"
          ref={statusRef}
          role="status"
          tabIndex={-1}
        >
          Merci, votre message est bien parti. Vous recevrez une réponse dès que
          possible.
        </p>
      ) : (
        <form
          ref={formRef}
          className="contact-form__form"
          action={WEB3FORMS_ENDPOINT}
          method="POST"
          aria-labelledby={CONTACT_FORM_TITLE_ID}
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
          <input
            type="hidden"
            name="subject"
            value="Nouveau message depuis genkumo.fr"
          />
          <input type="hidden" name="from_name" value="Genkumo" />
          <input
            className="contact-form__honeypot"
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="contact-form__layout">
            <div className="contact-form__column contact-form__column--stretch">
              <fieldset className="contact-form__fieldset contact-form__fieldset--choices">
                <legend className="contact-form__legend">
                  Votre projet
                  <RequiredMark />
                </legend>
                <p className="contact-form__hint">
                  Quel type de projet avez-vous en tête ?
                </p>
                <div className="contact-form__choices">
                  {PROJECT_OPTIONS.map((option) => (
                    <label className="contact-form__choice" key={option}>
                      <input
                        type="radio"
                        name="projet"
                        value={option}
                        required
                        aria-invalid="false"
                        data-error={projetErrorId}
                        onInvalid={handleInvalid}
                        onBlur={handleBlur}
                        onChange={handleInput}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
                <p className="contact-form__error" id={projetErrorId}>
                  Choisissez un type de projet.
                </p>
              </fieldset>

              <div className="contact-form__field contact-form__field--grow">
                <label className="contact-form__label" htmlFor={detailsId}>
                  Quelques détails
                  <RequiredMark />
                </label>
                <p className="contact-form__hint">
                  Parlez un peu de votre projet.
                </p>
                <textarea
                  className="contact-form__textarea"
                  id={detailsId}
                  name="details"
                  required
                  rows={6}
                  placeholder="Décrivez votre idée, vos besoins, les fonctionnalités que vous imaginez… Même si tout n'est pas encore très clair, quelques indications suffisent pour commencer."
                  aria-invalid="false"
                  data-error={detailsErrorId}
                  onInvalid={handleInvalid}
                  onBlur={handleBlur}
                  onInput={handleInput}
                />
                <p className="contact-form__error" id={detailsErrorId}>
                  Décrivez votre projet en quelques mots.
                </p>
              </div>
            </div>

            <div className="contact-form__column">
              <div className="contact-form__field">
                <label className="contact-form__label" htmlFor={budgetId}>
                  Votre budget{" "}
                  <span className="contact-form__optional">(facultatif)</span>
                </label>
                <p className="contact-form__hint">
                  Avez-vous déjà une idée du budget prévu ?
                </p>
                <select
                  className="contact-form__select"
                  id={budgetId}
                  name="budget"
                  defaultValue=""
                >
                  <option value="">Choisissez une tranche</option>
                  {BUDGET_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset className="contact-form__fieldset contact-form__fieldset--choices">
                <legend className="contact-form__legend">
                  Le délai souhaité{" "}
                  <span className="contact-form__optional">(facultatif)</span>
                </legend>
                <p className="contact-form__hint">
                  Quand aimeriez-vous concrétiser votre projet ?
                </p>
                <div className="contact-form__choices">
                  {DELAY_OPTIONS.map((option) => (
                    <label className="contact-form__choice" key={option}>
                      <input type="radio" name="delai" value={option} />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="contact-form__field">
                <label className="contact-form__label" htmlFor={nameId}>
                  Votre nom
                  <RequiredMark />
                </label>
                <input
                  className="contact-form__input"
                  id={nameId}
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  aria-invalid="false"
                  data-error={nameErrorId}
                  onInvalid={handleInvalid}
                  onBlur={handleBlur}
                  onInput={handleInput}
                />
                <p className="contact-form__error" id={nameErrorId}>
                  Indiquez votre nom.
                </p>
              </div>

              <div className="contact-form__field">
                <label className="contact-form__label" htmlFor={emailId}>
                  Votre adresse e-mail
                  <RequiredMark />
                </label>
                <input
                  className="contact-form__input"
                  id={emailId}
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-invalid="false"
                  data-error={emailErrorId}
                  onInvalid={handleInvalid}
                  onBlur={handleBlur}
                  onInput={handleInput}
                />
                <p className="contact-form__error" id={emailErrorId}>
                  Indiquez une adresse e-mail au format nom@exemple.fr.
                </p>
              </div>

              <div className="contact-form__field">
                <label className="contact-form__label" htmlFor={phoneId}>
                  Votre numéro de téléphone{" "}
                  <span className="contact-form__optional">(facultatif)</span>
                </label>
                <input
                  className="contact-form__input"
                  id={phoneId}
                  type="tel"
                  name="telephone"
                  autoComplete="tel"
                />
              </div>

              {status === "error" ? (
                <p
                  className="contact-form__status contact-form__status--error"
                  ref={statusRef}
                  role="status"
                  tabIndex={-1}
                >
                  L'envoi a échoué. Réessayez, ou écrivez à{" "}
                  <a className="contact-form__mailto" href={CONTACT_MAILTO}>
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              ) : null}

              <button
                className="contact-form__submit"
                type="submit"
                disabled={status === "submitting"}
              >
                {status === "submitting"
                  ? "Envoi en cours…"
                  : "Envoyer le message"}
              </button>

              <p className="contact-form__privacy">
                Les informations recueillies sont traitées par Bouvier Mattia
                (Genkumo) pour répondre à votre demande. Les champs marqués d'un
                astérisque sont obligatoires. Les données sont transmises à
                Web3Forms pour l'acheminement du message. Vous disposez d'un
                droit d'accès, de rectification, d'effacement et d'opposition.
                Pour en savoir plus et exercer vos droits, consultez la{" "}
                <button
                  className="contact-form__privacy-link"
                  type="button"
                  onClick={onPrivacy}
                >
                  politique de confidentialité
                </button>
                , ou écrivez à{" "}
                <a className="contact-form__mailto" href={CONTACT_MAILTO}>
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

export { CONTACT_FORM_TITLE_ID };
export default ContactForm;
