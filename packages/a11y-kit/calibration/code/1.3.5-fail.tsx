// Calibration (1.3.5, should be flagged): an email field with no autocomplete token.
export function Newsletter() {
  return (
    <form>
      <label htmlFor="mail">Email</label>
      <input id="mail" type="email" />
    </form>
  );
}
