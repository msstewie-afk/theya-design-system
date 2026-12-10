// Calibration (1.3.5, should pass): the same field announces its purpose.
export function Newsletter() {
  return (
    <form>
      <label htmlFor="mail">Email</label>
      <input id="mail" type="email" autoComplete="email" />
    </form>
  );
}
