import type { Page } from '@playwright/test';

/**
 * Part A of the screen-reader checklist (WCAG 4.1.3): one status message per
 * scenario. `act` performs the action with the keyboard where it can; `expect`
 * lists text that must be heard (case-insensitive, substring). The texts are
 * what the page publishes for assistive tech; the VoiceOver run checks that
 * VoiceOver actually speaks them.
 */
export interface Scenario {
  id: string;
  component: string;
  story: string;
  act: (page: Page) => Promise<void>;
  expect: string[];
  /** How long to listen after the action, ms. Default 2500. */
  listen?: number;
  /** Not automated: why, and what covers it instead. The runner lists it and skips it. */
  manual?: string;
}

/** Clipboard writes need a permission Playwright's WebKit can't grant: stub it. */
async function stubClipboard(page: Page) {
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => {}, readText: async () => '' } });
  });
}

/**
 * Pacing between moving focus and pressing a key. A person hears the focused
 * control before acting on it; a script that focuses and presses within a few
 * ms makes VoiceOver speak the focus move over (and drop) the announcement
 * being tested. The VoiceOver runner replaces `beforeKey` with "wait until
 * VoiceOver has gone quiet"; the dry run only pauses briefly.
 */
export const pace = {
  /** Number of phrases VoiceOver had spoken at the last key (runner bookkeeping). */
  mark: 0,
  beforeKey: async (page: Page) => { await page.waitForTimeout(50); },
  /**
   * Sends one key or chord ("Shift+ArrowRight"). The dry run uses Playwright's
   * synthetic events; the VoiceOver runner sends real OS key presses, because
   * VoiceOver reacts to synthetic ones differently (it drops announcements a
   * person hears).
   */
  key: async (page: Page, key: string) => { await page.keyboard.press(key); },
  /** Types text into the focused field, one key per 120 ms. */
  type: async (_page: Page, target: ReturnType<Page['locator']>, text: string) => { await target.pressSequentially(text, { delay: 120 }); },
};

const press = async (page: Page, key: string) => { await pace.beforeKey(page); await pace.key(page, key); };
/** Types like a person (one key every 120 ms), after the focus move has been heard. */
const typeText = async (page: Page, target: ReturnType<Page['locator']>, text: string) => { await pace.beforeKey(page); await target.focus(); await pace.type(page, target, text); };

export const SCENARIOS: Scenario[] = [
  {
    id: 'button-loading', component: 'Button', story: 'actions-button--interactive-loading', expect: ["Saving", "Saved"], listen: 3500,
    act: async (page) => { await page.getByRole('button', { name: 'Save changes' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'copybutton', component: 'CopyButton', story: 'actions-copybutton--sizes', expect: ["Copied"],
    act: async (page) => { await stubClipboard(page); await page.locator('[data-slot=button]').first().focus(); await press(page, 'Enter'); },
  },
  {
    id: 'copybutton-icon', component: 'CopyButton', story: 'actions-copybutton--icon-only', expect: ["Copied to clipboard"],
    act: async (page) => { await stubClipboard(page); await page.getByRole('button', { name: /^Copy/ }).first().focus(); await press(page, 'Enter'); },
  },
  {
    id: 'stickyactionbar', component: 'StickyActionBar', story: 'actions-stickyactionbar--bulk-selection', expect: ["1 selected", "2 selected"],
    act: async (page) => { const boxes = page.getByRole('checkbox'); await boxes.nth(1).focus(); await press(page, 'Space'); await page.waitForTimeout(1200); await boxes.nth(2).focus(); await press(page, 'Space'); },
  },
  {
    id: 'toaster-success', component: 'Toaster', story: 'status-feedback-toaster--done', expect: ["License issued"],
    act: async (page) => { await page.getByRole('button', { name: 'Issue license' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'toaster-error', component: 'Toaster', story: 'status-feedback-toaster--failed-try-again', expect: ["Couldn't reissue license"], listen: 3500,
    act: async (page) => { await page.getByRole('button', { name: /Reissue/ }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'actiontoast', component: 'ActionToast', story: 'status-feedback-actiontoast--default', expect: ["Gallery deleted"],
    act: async (page) => { await page.getByRole('button', { name: 'Delete gallery' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'feedbackwidget', component: 'FeedbackWidget', story: 'status-feedback-feedbackwidget--default', expect: ["Thanks for your feedback"],
    act: async (page) => {
      await page.getByRole('button', { name: 'No' }).focus(); await press(page, 'Enter');
      await page.locator('fieldset button').first().click();
      await page.getByRole('button', { name: /send/i }).focus(); await press(page, 'Enter');
    },
  },
  {
    id: 'field', component: 'Field', story: 'form-structure-form--default', expect: ["Use lowercase letters, numbers and hyphens"],
    act: async (page) => { const f = page.getByRole('textbox').first(); await f.focus(); await f.fill(''); await typeText(page, f, 'Bad name'); await press(page, 'Tab'); },
  },
  {
    id: 'timefield', component: 'TimeField', story: 'date-time-timefield--min-max', expect: ["Choose a time from 9:00 AM to 5:00 PM"],
    act: async (page) => { const f = page.getByRole('combobox', { name: 'Business hours' }); await f.focus(); await f.fill('23:00'); await press(page, 'Enter'); await press(page, 'Tab'); },
  },
  {
    id: 'taginput', component: 'TagInput', story: 'text-input-taginput--default', expect: ["Added backups", "Removed backups"],
    act: async (page) => { const f = page.getByRole('textbox', { name: 'Tags' }); await f.focus(); await typeText(page, f, 'backups'); await press(page, 'Enter'); await page.waitForTimeout(1200); await press(page, 'Backspace'); await press(page, 'Backspace'); },
  },
  {
    id: 'secretfield', component: 'SecretField', story: 'text-input-secretfield--revealed-by-default', expect: ["Copied"],
    act: async (page) => { await stubClipboard(page); await page.getByRole('button', { name: /^Copy/ }).first().focus(); await press(page, 'Enter'); },
  },
  {
    id: 'promptarea', component: 'PromptArea', story: 'ai-chat-promptarea--busy', expect: [], act: async () => {},
    manual: "The Busy story's own play test presses Stop on load, so the busy -> finished change is over before anyone listens. Covered by code review (always-mounted role=status).",
  },
  {
    id: 'promptarea-limit', component: 'PromptArea', story: 'ai-chat-promptarea--with-character-limit', expect: ["exceeds the 120-character limit"],
    act: async (page) => { const f = page.getByRole('textbox', { name: 'Message' }); await f.focus(); await f.fill('x'.repeat(400)); },
  },
  {
    id: 'holdtotalk', component: 'HoldToTalk', story: 'ai-chat-holdtotalk--default', expect: ["Release to send"],
    act: async (page) => { await page.getByRole('button', { name: 'Hold to talk' }).focus(); await pace.beforeKey(page); await page.keyboard.down('Space'); await page.waitForTimeout(1500); await page.keyboard.up('Space'); },
  },
  {
    id: 'chat', component: 'Chat', story: 'ai-chat-chat--typing', expect: [], act: async () => {},
    manual: 'The story renders ChatTyping already in place; the announcement happens when it is inserted into the log. Covered by code review (role=log + role=status).',
  },
  {
    id: 'command', component: 'Command', story: 'search-filter-command--inline', expect: ["No results found"],
    act: async (page) => { const f = page.getByRole('combobox', { name: 'Command menu' }); await f.focus(); await typeText(page, f, 'zzqx'); },
  },
  {
    id: 'filterfield', component: 'FilterField', story: 'search-filter-filterfield--default', expect: ["No attributes"],
    act: async (page) => { const f = page.getByRole('textbox', { name: 'Filter galleries' }); await f.click(); await typeText(page, f, 'zzqx'); },
  },
  {
    id: 'datagridtoolbar', component: 'DataGridToolbar', story: 'data-datagridtoolbar--default', expect: ["1 selected"],
    act: async (page) => { await page.getByRole('checkbox', { name: 'Select Golden hour' }).focus(); await press(page, 'Space'); await page.waitForTimeout(1200); await page.getByRole('checkbox', { name: 'Select all' }).focus(); await press(page, 'Space'); },
  },
  {
    id: 'kanban', component: 'Kanban', story: 'data-kanban--default', expect: ["Picked up", "moved to", "Dropped"],
    act: async (page) => { await page.getByRole('button').first().focus(); await press(page, 'Space'); await page.waitForTimeout(600); await press(page, 'ArrowRight'); await page.waitForTimeout(600); await press(page, 'Space'); },
  },
  {
    id: 'scheduler', component: 'Scheduler', story: 'data-scheduler--week', expect: ["Oct 12"],
    act: async (page) => { await page.getByRole('button', { name: 'Next week' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'rangebrush', component: 'RangeBrush', story: 'charts-rangebrush--line', expect: ["Aug 1", "Selected Aug 1 to Aug 3", "Selection cleared"],
    act: async (page) => { await page.getByRole('group', { name: 'Select a date range' }).focus(); await press(page, 'ArrowRight'); await press(page, 'Shift+ArrowRight'); await press(page, 'Shift+ArrowRight'); await page.waitForTimeout(800); await press(page, 'Escape'); },
  },
  {
    id: 'dropzone', component: 'Dropzone', story: 'files-dropzone--empty', expect: [], act: async () => {},
    manual: 'No story switches loading -> done on its own (the consumer drives it). Covered by code review: announce() on status change.',
  },
  {
    id: 'lightbox', component: 'Lightbox', story: 'overlays-lightbox--gallery', expect: ["Image 2 of 5"],
    act: async (page) => { await page.getByRole('button', { name: /^Open image 1/ }).focus(); await press(page, 'Enter'); await page.waitForTimeout(800); await press(page, 'ArrowRight'); },
  },
  {
    id: 'swipedeck', component: 'SwipeDeck', story: 'motion-swipedeck--default', expect: ["3 cards left"],
    act: async (page) => { await page.getByRole('button', { name: 'Keep' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'alert', component: 'Alert', story: 'status-feedback-alert--default', expect: [], act: async () => {},
    manual: 'Stories show static banners (no role, by design). A live alert is role=alert/status on mount; covered by code review.',
  },
  {
    id: 'terminal', component: 'Terminal', story: 'code-terminal--reconnect', expect: [], act: async () => {},
    manual: 'The story shows each connection state side by side; nothing changes. Covered by code review (role=status on the header line).',
  },
  {
    id: 'countdown', component: 'Countdown', story: 'data-countdown--resend-code', expect: ["Resend code"], listen: 32000,
    act: async () => {},
  },
  {
    // 3.3.1 / 4.1.3: a hex it can't read is put back and the message under the fields is an alert.
    id: 'colorpicker', component: 'ColorPicker', story: 'selection-colorpicker--hex-only', expect: ["Enter a hex color"],
    act: async (page) => { const f = page.getByRole('textbox', { name: 'Hex' }); await f.focus(); await f.fill(''); await typeText(page, f, 'zz'); await press(page, 'Enter'); },
  },
  {
    id: 'autocomplete', component: 'Autocomplete', story: 'selection-autocomplete--default', expect: ["No results"],
    act: async (page) => { const f = page.getByRole('combobox', { name: 'Search sections' }); await f.focus(); await typeText(page, f, 'zzqx'); },
  },
  {
    // Geolocation is granted and set for the page, so "Find near me" sorts the list.
    id: 'mapview', component: 'MapView', story: 'data-mapview--default', expect: ["Sorted by distance"],
    act: async (page) => {
      await page.context().grantPermissions(['geolocation']);
      await page.context().setGeolocation({ latitude: 38.75, longitude: -9.14 });
      await page.getByRole('button', { name: 'Find near me' }).focus(); await press(page, 'Enter');
    },
  },
  // Patterns
  {
    // The story's own play has already failed once with "fail@…" (stories always
    // run their play); submitting again must read the error again.
    id: 'sitefooter', component: 'SiteFooter', story: 'patterns-navigation-sitefooter--newsletter-error', expect: ["This address bounced before"],
    act: async (page) => {
      await page.getByRole('status').filter({ hasText: 'bounced' }).waitFor();
      await page.getByRole('button', { name: 'Subscribe' }).focus(); await press(page, 'Enter');
    },
  },
  {
    id: 'accesstokens', component: 'AccessTokens', story: 'patterns-app-accesstokens--default', expect: ["Key revoked"],
    act: async (page) => { await page.getByRole('button', { name: 'Revoke Portfolio website' }).focus(); await press(page, 'Enter'); await page.getByRole('alertdialog').getByRole('button', { name: 'Revoke' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'activityhistory', component: 'ActivityHistory', story: 'patterns-app-activityhistory--default', expect: ["0 events match your filters"],
    act: async (page) => { const f = page.getByRole('searchbox', { name: /Search events/ }); await f.focus(); await typeText(page, f, 'zzqx'); },
  },
  {
    id: 'cart', component: 'Cart', story: 'patterns-commerce-cart--default', expect: ["Enter a promo code", "isn't a valid code"],
    act: async (page) => {
      await page.getByRole('button', { name: 'Have a promo code?' }).focus(); await press(page, 'Enter');
      const f = page.getByRole('textbox', { name: 'Promo code' }); await f.fill('');
      await page.getByRole('button', { name: 'Apply' }).focus(); await press(page, 'Enter');
      await page.waitForTimeout(1200);
      await f.fill('NOPE'); await page.getByRole('button', { name: 'Apply' }).focus(); await press(page, 'Enter');
    },
  },
  {
    id: 'comparison', component: 'Comparison', story: 'patterns-catalog-comparison--default', expect: ["1 of 4 selected for comparison", "2 of 4 selected for comparison"],
    act: async (page) => { await page.getByRole('checkbox', { name: 'Compare Golden hour presets' }).focus(); await press(page, 'Space'); await page.waitForTimeout(1200); await page.getByRole('checkbox', { name: 'Compare Blue hour presets' }).focus(); await press(page, 'Space'); },
  },
  {
    id: 'facetedlist', component: 'FacetedList', story: 'patterns-catalog-facetedlist--default', expect: ["6 products"],
    act: async (page) => { await page.getByRole('checkbox').first().focus(); await press(page, 'Space'); },
  },
  {
    id: 'itempage', component: 'ItemPage', story: 'patterns-catalog-itempage--default', expect: ["of 4"],
    act: async (page) => { await page.getByRole('button', { name: 'Next screenshot' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'reviews', component: 'Reviews', story: 'patterns-catalog-reviews--default', expect: ["3 reviews with 5"],
    act: async (page) => { await page.getByRole('button', { name: '5 stars 3 reviews' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'listview', component: 'ListView', story: 'patterns-app-listview--with-bulk-and-row-actions', expect: ["1 user"],
    act: async (page) => { const f = page.getByRole('textbox', { name: /Search users/ }); await f.focus(); await typeText(page, f, 'Elio'); },
  },
  {
    id: 'notificationcenter', component: 'NotificationCenter', story: 'patterns-app-notificationcenter--default', expect: ["3 notifications"],
    act: async (page) => { await page.getByRole('radio', { name: /^Unread/ }).focus(); await press(page, 'Space'); },
  },
  {
    id: 'setupflow', component: 'SetupFlow', story: 'patterns-app-setupflow--default', expect: ["Enter a portal address", "Step 2 of 3"], listen: 3500,
    act: async (page) => {
      await page.getByRole('button', { name: 'Next' }).focus(); await press(page, 'Enter');
      await page.waitForTimeout(1200);
      const f = page.getByRole('textbox', { name: 'Portal address' }); await typeText(page, f, 'selene-weddings.aether.photo');
      await page.getByRole('button', { name: 'Next' }).focus(); await press(page, 'Enter');
    },
  },
  {
    id: 'orderhistory', component: 'OrderHistory', story: 'patterns-account-orderhistory--default', expect: ["1 order"],
    act: async (page) => { const f = page.getByRole('searchbox', { name: 'Search orders' }); await f.focus(); await typeText(page, f, 'TH-24'); },
  },
  {
    id: 'passwordreset', component: 'PasswordReset', story: 'patterns-account-passwordreset--request', expect: ["Link sent again to"], listen: 3500,
    act: async (page) => {
      await page.getByRole('button', { name: 'Send reset link' }).focus(); await press(page, 'Enter');
      await page.waitForTimeout(31000); // "Resend" is offered after 30 s
      await page.getByRole('button', { name: /Resend/ }).focus(); await press(page, 'Enter');
    },
  },
  {
    id: 'preferences', component: 'Preferences', story: 'patterns-app-preferences--default', expect: ["Saved"],
    act: async (page) => { await page.getByRole('switch').first().focus(); await press(page, 'Space'); },
  },
  {
    id: 'saveditems', component: 'SavedItems', story: 'patterns-account-saveditems--default', expect: ["Removed", "Watermark presets"],
    act: async (page) => { await page.getByRole('button', { name: 'Remove Watermark presets' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'searchbox', component: 'SearchBox', story: 'patterns-search-searchbox--default', expect: ["1 option"],
    act: async (page) => { const f = page.getByRole('combobox', { name: 'Search' }); await f.focus(); await typeText(page, f, 'ce'); },
  },
  {
    id: 'statustracker', component: 'StatusTracker', story: 'patterns-account-statustracker--live', expect: ["of 5"], listen: 9000,
    act: async () => {},
  },
  {
    id: 'teammemberlist', component: 'TeamMemberList', story: 'patterns-app-teammemberlist--default', expect: ["needs an @", "Invite sent"], listen: 3500,
    act: async (page) => {
      const f = page.getByRole('textbox').first(); await f.focus(); await typeText(page, f, 'nope');
      await page.getByRole('button', { name: 'Send invite' }).first().focus(); await press(page, 'Enter');
      await page.waitForTimeout(1200);
      await f.fill('jamie@seashell.dev'); await page.getByRole('button', { name: 'Send invite' }).first().focus(); await press(page, 'Enter');
    },
  },
  // Landing merge (agent1, 2026-11-01): OrbitCarousel replaced Ring/Fan; uploads and CompletionBurst are new.
  // Carousels: the slide the story opens on depends on how far its play test got (WebKit is slower), so the
  // expectation is the announcement format "{i} of {n}: {heading}"; the dry run checks the exact pairing.
  {
    id: 'orbit-wall', component: 'OrbitCarousel', story: 'motion-orbitcarousel--wall', expect: ["of 6: "],
    act: async (page) => { await page.getByRole('button', { name: 'Next slide' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'orbit-fan', component: 'OrbitCarousel', story: 'motion-orbitcarousel--fan', expect: ["of 6: "],
    act: async (page) => { await page.getByRole('button', { name: 'Previous slide' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'landing-ring', component: 'Card motion', story: 'patterns-landing-card-motion--ring', expect: ["of 8: "],
    act: async (page) => { await page.getByRole('button', { name: 'Next slide' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'landing-fan', component: 'Card motion', story: 'patterns-landing-card-motion--fan', expect: ["of 4: "],
    act: async (page) => { await page.getByRole('button', { name: 'Previous slide' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'attachment-upload', component: 'Attachment', story: 'files-attachment--upload-flow', expect: ["Uploading 2024-my-portfolio.pdf", "2024-my-portfolio.pdf uploaded"], listen: 8000,
    // Start to finish only: with VoiceOver the runner waits for silence before each key, and the upload
    // finishes before Pause could be pressed. Pause/resume use the same live region (dry run covers them).
    act: async (page) => {
      await page.getByRole('button', { name: 'Pause upload' }).waitFor({ state: 'detached', timeout: 15000 });
      await page.getByRole('button', { name: /^Upload( again)?$/ }).focus(); await press(page, 'Enter');
    },
  },
  {
    id: 'uploadpanel-live', component: 'UploadPanel', story: 'files-uploadpanel--live', expect: ["Uploaded 3 files"], listen: 10000,
    // Start to finish only, for the same reason as attachment-upload. The start isn't announced: the panel
    // mounts with "Uploading 3 files" already in its live region (reported to agent1, 2026-11-01).
    act: async (page) => { await page.getByRole('button', { name: 'Upload 3 files' }).focus(); await press(page, 'Enter'); },
  },
  {
    id: 'completionburst', component: 'CompletionBurst', story: 'motion-completionburst--flow', expect: ["Preparing your plan", "Your plan is ready"], listen: 6000,
    // The story's play test may already have pressed Start ("Start again" then); either way, let any burst finish and press it.
    act: async (page) => { const start = page.getByRole('button', { name: /^Start( again)?$/ }); await start.waitFor({ timeout: 15000 }); await page.waitForTimeout(3000); await start.focus(); await press(page, 'Enter'); },
  },
];
