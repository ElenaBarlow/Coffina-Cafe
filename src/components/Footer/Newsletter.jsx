import React from 'react';

import SubHeading from '../SubHeading/SubHeading';
import { cafeInfo } from '../../content';
import './Newsletter.css';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Newsletter = () => {
  const [email, setEmail] = React.useState('');
  const [error, setError] = React.useState('');
  const [status, setStatus] = React.useState('idle');
  const timeoutRef = React.useRef();
  const strings = cafeInfo.newsletter;

  React.useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    if (error) setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    if (!emailPattern.test(email.trim())) {
      setError(strings.invalidEmail);
      return;
    }

    setError('');
    setStatus('submitting');
    timeoutRef.current = setTimeout(() => {
      setStatus('success');
    }, 600);
  };

  return (
    <div className="app__newsletter">
      <div className="app__newsletter-heading">
        <SubHeading title={strings.eyebrow} />
        <h2 className="headtext__cormorant">{strings.heading}</h2>
        <p className="p__opensans">{strings.description}</p>
      </div>

      {status === 'success' ? (
        <div className="app__newsletter-success" aria-live="polite">
          <p className="p__opensans">{strings.success}</p>
        </div>
      ) : (
        <form className="app__newsletter-form" onSubmit={handleSubmit} noValidate>
          <div className="app__newsletter-field">
            <label className="app__newsletter-label" htmlFor="newsletter-email">
              {strings.emailLabel}
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={handleEmailChange}
              placeholder={strings.emailPlaceholder}
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? 'newsletter-email-error' : undefined}
            />
            {error && (
              <p className="app__newsletter-error" id="newsletter-email-error" role="alert">
                {error}
              </p>
            )}
          </div>
          <button type="submit" className="custom__button" disabled={status === 'submitting'}>
            {status === 'submitting' ? strings.submitting : strings.submit}
          </button>
        </form>
      )}
    </div>
  );
};

export default Newsletter;
