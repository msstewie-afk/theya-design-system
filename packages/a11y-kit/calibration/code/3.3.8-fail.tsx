// Calibration (3.3.8, should be flagged): password without autocomplete, paste blocked.
export function SignIn() {
  return (
    <form>
      <label htmlFor="pw">Password</label>
      <input id="pw" type="password" onPaste={(e) => e.preventDefault()} />
      <button type="submit">Sign in</button>
    </form>
  );
}
