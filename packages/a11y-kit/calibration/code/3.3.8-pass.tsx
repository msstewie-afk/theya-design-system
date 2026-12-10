// Calibration (3.3.8, should pass): password managers can fill the field and paste works.
export function SignIn() {
  return (
    <form>
      <label htmlFor="pw">Password</label>
      <input id="pw" type="password" autoComplete="current-password" />
      <button type="submit">Sign in</button>
    </form>
  );
}
