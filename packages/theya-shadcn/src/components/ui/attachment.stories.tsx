import { useEffect, useState, type ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { Download, Pause, Play, Refresh } from 'iconoir-react';
import { KebabIconHorizontal } from './kebab-icon';
import { Attachment } from './attachment';
import { Button } from './button';
import { Separator } from './separator';
import { attachmentGuidelines } from './attachment.guidelines';
import { resetFocus, tabTo } from '../../test/keyboard';


/** Story helper: an Attachment whose remove button really removes it (reload the story to bring it back). */
function RemovableAttachment(props: ComponentProps<typeof Attachment>) {
  const [gone, setGone] = useState(false);
  if (gone) return null;
  const { onRemove } = props;
  return (
    <Attachment
      {...props}
      onRemove={
        onRemove &&
        (() => {
          onRemove();
          setGone(true);
        })
      }
    />
  );
}

// Notes moved from the Docs description (the page now shows a reader-facing
// summary):
//   The display unit File is built on — pill/card/row/line variants.
const meta: Meta<typeof Attachment> = {
  title: 'Files/Attachment',
  component: Attachment,
  tags: ['autodocs'],
  parameters: {
    guidelines: attachmentGuidelines,
    docs: {
      description: {
        component:
          "A file that’s already attached — in a message, a ticket, a list of uploads — as a pill, a card, a row or a line. Staged files can be removed, failed ones say why.",
      },
    },
  },
  args: { name: 'quarterly-report.pdf', size: 248000 },
  render: (args) => <RemovableAttachment {...args} />,
  argTypes: {
    name: { control: 'text', description: 'File name.', table: { category: 'Content' } },
    size: { control: 'number', description: 'File size in bytes, formatted for display.', table: { category: 'Content' } },
    onClick: { control: false, description: 'Fires when the attachment is clicked (ignored when href is set).', table: { category: 'Behavior' } },
    onRemove: { control: false, description: 'Shows a remove control; fires when it is activated.', table: { category: 'Behavior' } },
    removeLabel: { control: 'text', description: 'Accessible name for the remove button. Default "Remove {name}".', table: { category: 'Content' } },
    actions: { control: false, description: 'Extra action controls rendered in the slot.', table: { category: 'Advanced' } },
    variant: {
      control: 'inline-radio',
      options: ['pill', 'card', 'row', 'line'],
      description: 'Shape: inline chip, thumbnail tile, list line, or dense line',
      table: { category: 'Appearance' },
    },
    type: { control: 'text', description: 'MIME type, used to pick the kind icon/label.', table: { category: 'Content' } },
    metaText: { control: 'text', description: 'Secondary metadata line, e.g. "Modified today". Overridden by error when set.', table: { category: 'Content' } },
    error: { control: 'text', description: 'Error message, shown instead of metaText and styled danger.', table: { category: 'State' } },
    showKind: { control: 'boolean', description: 'Shows the file-kind label (from mimeLabels) instead of metaText.', table: { category: 'Appearance' } },
    showMeta: { control: 'boolean', description: 'Shows the secondary metadata line (size/kind/metaText) below the name.', table: { category: 'Appearance' } },
    selected: { control: 'boolean', description: 'Marks the file as picked — a ring on top of the hover fill, plus aria-current on a link.', table: { category: 'Appearance' } },
    previewUrl: { control: 'text', description: 'Thumbnail image URL, replaces the kind icon when set.', table: { category: 'Content' } },
    href: { control: 'text', description: "Turns the name into a real link, its ::after stretched over the whole surface as the hit target.", table: { category: 'Behavior' } },
    mimeLabels: { control: false, description: 'Overrides for the MIME-type-to-label mapping used by showKind.', table: { category: 'Advanced' } },
    upload: {
      control: 'inline-radio',
      options: [undefined, 'uploading', 'paused', 'done'],
      description: 'Upload state: a progress bar and "3.4 MB of 12.8 MB · 26%" while uploading or paused, "Completed" with a check when done. A failed upload is `error`.',
      table: { category: 'State' },
    },
    progress: { control: { type: 'range', min: 0, max: 100 }, description: '0–100, with `upload`.', table: { category: 'State' } },
    className: { control: false, description: 'Class on the root element.', table: { category: 'Advanced' } },
  },
};

export default meta;
type Story = StoryObj<typeof Attachment>;

/** Name + size with a type icon picked from the extension. */
export const Default: Story = {};

/** The same file in all four `variant` shapes — `card`, `row`, `pill` and `line` — each with a remove control. */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[280px]">
      <RemovableAttachment variant="card" name="report.pdf" size={242000} type="application/pdf" onRemove={() => {}} />
      <RemovableAttachment variant="row" name="report.pdf" size={242000} type="application/pdf" onRemove={() => {}} />
      <RemovableAttachment variant="pill" name="report.pdf" size={242000} type="application/pdf" onRemove={() => {}} />
      <RemovableAttachment variant="line" name="report.pdf" size={242000} onRemove={() => {}} />
    </div>
  ),
};

/** A removable chip that disappears once removed. */
export const Removable: Story = {
  render: function RemovableExample(args) {
    const [gone, setGone] = useState(false);
    if (gone) return <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">Removed</p>;
    return <Attachment {...args} onRemove={() => setGone(true)} />;
  },
  // Keyboard: the remove control is reachable with Tab and works with Enter.
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    resetFocus();
    await tabTo(canvas.getByRole('button', { name: /^Remove / }));
    await userEvent.keyboard('{Enter}');
    await expect(await canvas.findByText('Removed')).toBeVisible();
  },
};

/** A wrapping row of staged pills of different kinds. */
export const PendingQueue: Story = {
  name: 'Pending queue',
  render: () => (
    <div className="flex max-w-[600px] flex-row flex-wrap gap-2">
      <RemovableAttachment name="logo.svg" size={12800} onRemove={() => {}} />
      <RemovableAttachment name="demo.mp4" type="video/mp4" size={48400000} onRemove={() => {}} />
      <RemovableAttachment name="data.csv" type="text/plain" size={9200} onRemove={() => {}} />
      <RemovableAttachment name="archive.zip" type="application/zip" size={1280000} onRemove={() => {}} />
      <RemovableAttachment name="main.ts" size={4100} onRemove={() => {}} />
    </div>
  ),
};

/** `type` picks the icon and (with `showKind`) spells the MIME label out in the meta line. */
export const FileFormats: Story = {
  name: 'File formats',
  render: () => (
    <div className="flex max-w-[600px] flex-row flex-wrap gap-2">
      <RemovableAttachment name="quarterly-report" type="application/pdf" size={248000} />
      <RemovableAttachment name="cover" type="image/png" size={184000} />
      <RemovableAttachment name="release" type="video/mp4" size={48400000} />
      <RemovableAttachment name="export" type="text/plain" size={9200} />
      <RemovableAttachment name="bundle" type="application/zip" size={1280000} />
    </div>
  ),
};

/** `actions` replaces the built-in remove button with any control you pass. */
/** `actions` renders alongside the built-in remove button — any icon works, not just Download. */
export const ExtraButton: Story = {
  name: 'Extra button',
  args: {
    actions: <Button appearance="ghost" size="sm" iconOnly aria-label="Download quarterly-report.pdf" leftIcon={<Download />} />,
    onRemove: () => {},
  },
};

/** Thumbnail-forward tile, one with a real preview, one with a trailing custom action. */
export const Card: Story = {
  render: () => (
    <div className="grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
      <RemovableAttachment variant="card" name="quarterly-report.pdf" type="application/pdf" size={248000} onRemove={() => {}} />
      <RemovableAttachment
        variant="card"
        name="cover.png"
        type="image/png"
        size={184000}
        previewUrl="asset-examples/silk/3-square.webp"
        onRemove={() => {}}
      />
      <RemovableAttachment
        variant="card"
        name="release.mp4"
        type="video/mp4"
        size={48400000}
        actions={<Button appearance="ghost" size="sm" iconOnly aria-label="Download release.mp4" leftIcon={<Download />} />}
      />
    </div>
  ),
};

/** An invalid file states its reason with role="alert" and turns its content destructive. */
/**
 * ATTACHMENT_MIME_LABELS holds the English fallbacks; pass a translated map
 * through mimeLabels to localize, keys you leave out keep the fallback. Two
 * more strings the component does not own: error is yours to pass already
 * translated, and the remove button's accessible name comes from removeLabel
 * (default "Remove {name}") — shown here in German.
 */
export const Translated: Story = {
  name: 'Translated strings',
  render: () => {
    const de: Record<string, string> = {
      'application/pdf': 'PDF-Dokument',
      'image/png': 'PNG-Bild',
    };
    // Phones: one tile per row, so the longer German names and labels stay readable.
    return (
      <div className="grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
        <RemovableAttachment
          variant="card"
          name="quartalsbericht.pdf"
          type="application/pdf"
          size={248000}
          mimeLabels={de}
          onRemove={() => {}}
          removeLabel="quartalsbericht.pdf entfernen"
        />
        <RemovableAttachment
          variant="card"
          name="titelbild.png"
          type="image/png"
          size={184000}
          previewUrl="asset-examples/silk/3-square.webp"
          mimeLabels={de}
          onRemove={() => {}}
          removeLabel="titelbild.png entfernen"
        />
        {/* text/plain is untranslated here, so it keeps the English fallback. */}
        <RemovableAttachment
          variant="card"
          name="export.csv"
          type="text/plain"
          size={9200}
          mimeLabels={de}
          error="Überschreitet das Upload-Limit von 2 GB"
          onRemove={() => {}}
          removeLabel="export.csv entfernen"
        />
      </div>
    );
  },
};

/** `error` replaces the meta line with the reason the file failed, announced as an alert and styled destructive. */
export const WithError: Story = {
  name: 'With error',
  args: { name: 'wedding-raws.zip', size: 5300000000, error: 'Exceeds the 2 GB upload limit', onRemove: () => {} },
};

/** The error treatment across shapes, with and without a control. */
export const FailureKinds: Story = {
  name: 'Failure kinds',
  render: () => (
    <div className="flex max-w-2xl flex-col gap-4">
      <div className="flex flex-wrap items-start gap-2">
        <RemovableAttachment name="wedding-raws.zip" size={5300000000} error="Exceeds the 2 GB upload limit" onRemove={() => {}} />
        <RemovableAttachment name="notes.pages" error="File type is not supported" />
      </div>
      <div className="flex flex-col gap-2">
        <RemovableAttachment variant="row" name="wedding-raws.zip" type="application/zip" size={5300000000} error="Exceeds the 2 GB upload limit" onRemove={() => {}} />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <RemovableAttachment variant="card" name="wedding-raws.zip" type="application/zip" size={5300000000} error="Exceeds the 2 GB upload limit" onRemove={() => {}} />
      </div>
    </div>
  ),
};

/** `metaText` appends a secondary string after the size/kind, in every shape; `error` takes the line over when both are set. */
export const CaptionLine: Story = {
  name: 'Caption line',
  render: () => (
    <div className="flex max-w-2xl flex-col gap-4">
      <div className="flex flex-wrap items-start gap-2">
        <RemovableAttachment name="logo.svg" size={12800} metaText="Uploaded by ada" />
        <RemovableAttachment name="main.ts" size={4100} metaText="Modified 2 days ago" onRemove={() => {}} />
      </div>
      <RemovableAttachment variant="row" name="quarterly-report.pdf" type="application/pdf" size={248000} metaText="Modified 2 days ago" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <RemovableAttachment variant="card" name="cover.png" type="image/png" size={184000} previewUrl="asset-examples/silk/3-square.webp" metaText="Uploaded today" />
      </div>
    </div>
  ),
};

/** `variant="line"` is the densest shape — no thumbnail, size against the right edge, failure on its own row. This is the row Dropzone's staged list renders. */
export const Compact: Story = {
  name: 'Compact',
  render: () => (
    <div className="flex max-w-lg flex-col gap-1">
      <RemovableAttachment variant="line" name="quarterly-report.pdf" size={248000} onRemove={() => {}} />
      <RemovableAttachment variant="line" name="cover.png" size={184000} onRemove={() => {}} />
      <RemovableAttachment variant="line" name="wedding-raws.zip" size={5300000000} error="Exceeds the 2 GB upload limit" onRemove={() => {}} />
      <RemovableAttachment variant="line" name="notes.md" size={4100} />
    </div>
  ),
};

/** Long names truncate rather than push the layout, in every shape; the pill is capped so one long name can't stretch a chip across a whole composer. */
export const LongNames: Story = {
  name: 'Long names',
  render: () => {
    const long = 'selene-weddings-moonrise-over-othrys-2026-08-04-full-raw-set-with-sidecars.zip';
    return (
      <div className="flex max-w-2xl flex-col gap-4">
        <div className="flex flex-wrap items-start gap-2">
          <RemovableAttachment name={long} size={5300000000} onRemove={() => {}} />
        </div>
        <RemovableAttachment variant="line" name={long} size={5300000000} onRemove={() => {}} />
        <RemovableAttachment variant="row" name={long} type="application/zip" size={5300000000} onRemove={() => {}} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <RemovableAttachment variant="card" name={long} type="application/zip" size={5300000000} onRemove={() => {}} />
        </div>
      </div>
    );
  },
};

/** `showKind` spells out the file kind from its MIME type (“PNG image”) in the meta line. */
export const KindLabel: Story = {
  name: 'Kind label',
  render: () => (
    <div className="flex flex-col gap-2 w-[280px]">
      <RemovableAttachment variant="row" name="cover.png" size={820000} type="image/png" showKind onRemove={() => {}} />
    </div>
  ),
};

/** `variant="row"`: type icon, name and size on one line, for files listed one under another. */
export const Wide: Story = {
  name: 'Wide',
  render: () => (
    <div className="flex max-w-lg flex-col gap-2 w-full max-w-[360px]">
      <RemovableAttachment variant="row" name="quarterly-report.pdf" type="application/pdf" size={248000} onRemove={() => {}} />
      <RemovableAttachment variant="row" name="cover.png" type="image/png" size={184000} onRemove={() => {}} />
      <RemovableAttachment variant="row" name="archive.zip" type="application/zip" size={1280000} onRemove={() => {}} />
    </div>
  ),
};

/** `href` turns the name into a real link that covers the whole row, while `actions` stay separately clickable; the row without `href` is static. */
export const AsLink: Story = {
  name: 'As link',
  render: () => (
    <div className="flex max-w-lg flex-col gap-2 w-full max-w-[360px]">
      <RemovableAttachment
        variant="row"
        href="#quarterly-report"
        name="quarterly-report.pdf"
        type="application/pdf"
        size={248000}
        actions={<Button appearance="ghost" size="sm" iconOnly aria-label="More actions" leftIcon={<KebabIconHorizontal />} className="[&_svg]:text-[var(--color-icon-icon)]" />}
      />
      <RemovableAttachment variant="row" href="#cover" name="cover.png" type="image/png" size={184000} />
      <RemovableAttachment variant="row" name="static.csv" type="text/plain" size={9200} />
    </div>
  ),
};

/** `selected` rings the picked file; click another card to move the selection. */
export const Selected: Story = {
  render: function SelectedExample() {
    const files = [
      { name: 'quarterly-report.pdf', type: 'application/pdf', size: 248000 },
      { name: 'cover.png', type: 'image/png', size: 184000 },
      { name: 'export.csv', type: 'text/plain', size: 9200 },
    ];
    const [picked, setPicked] = useState('cover.png');
    return (
      <div className="grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
        {files.map((f) => (
          <RemovableAttachment
            key={f.name}
            variant="card"
            name={f.name}
            type={f.type}
            size={f.size}
            selected={picked === f.name}
            aria-pressed={picked === f.name}
            // Any onClick-only (no href) row gets a real stretched <button>
            // inside Attachment; aria-pressed is forwarded onto it.
            onClick={() => setPicked(f.name)}
          />
        ))}
      </div>
    );
  },
};

/** Linked, selected and static attachments as rows and as pills — hover and focus them to compare the states. */
export const HoverFocusPress: Story = {
  name: 'Hover, focus, press',
  render: () => (
    <div className="flex max-w-lg flex-col gap-4">
      <div className="flex flex-col gap-2 w-full max-w-[360px]">
        <RemovableAttachment
          variant="row"
          href="#quarterly-report"
          name="quarterly-report.pdf"
          type="application/pdf"
          size={248000}
          actions={<Button appearance="ghost" size="sm" iconOnly aria-label="More actions" leftIcon={<KebabIconHorizontal />} className="[&_svg]:text-[var(--color-icon-icon)]" />}
        />
        <RemovableAttachment variant="row" href="#cover" name="cover.png" type="image/png" size={184000} selected />
        <RemovableAttachment variant="row" name="static.csv" type="text/plain" size={9200} />
      </div>
      <div className="flex flex-wrap items-start gap-2">
        <RemovableAttachment href="#logo" name="logo.svg" size={12800} />
        <RemovableAttachment href="#main" name="main.ts" size={4100} selected />
        <RemovableAttachment name="static.txt" size={2400} />
      </div>
    </div>
  ),
};

/** The four upload states in the row shape: uploading, paused, completed, failed (with Retry). Pause / retry / cancel are yours, in `actions` and `onRemove`. */
export const UploadStates: Story = {
  name: 'Upload states',
  render: () => (
    <div className="flex max-w-md flex-col gap-2">
      <Attachment variant="row" type="application/pdf" name="2024-my-portfolio.pdf" size={12_800_000} upload="uploading" progress={26}
        actions={<Button appearance="ghost" tone="neutral" size="sm" iconOnly aria-label="Pause 2024-my-portfolio.pdf" leftIcon={<Pause />} />} onRemove={() => {}} removeLabel="Cancel 2024-my-portfolio.pdf" />
      <Attachment variant="row" type="video/mp4" name="intro-movie.mp4" size={48_000_000} upload="paused" progress={62}
        actions={<Button appearance="ghost" tone="neutral" size="sm" iconOnly aria-label="Resume intro-movie.mp4" leftIcon={<Play />} />} onRemove={() => {}} removeLabel="Cancel intro-movie.mp4" />
      <Attachment variant="row" type="image/png" name="cover.png" size={2_400_000} upload="done" progress={100} onRemove={() => {}} />
      <Attachment variant="row" type="application/zip" name="assets.zip" size={86_000_000} upload="uploading" progress={40} error="Connection lost"
        actions={<Button appearance="ghost" tone="danger" size="sm" iconOnly aria-label="Retry assets.zip" leftIcon={<Refresh />} />} onRemove={() => {}} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole('progressbar', { name: '2024-my-portfolio.pdf' });
    await expect(bar).toHaveAttribute('aria-valuenow', '26');
    await expect(bar).toHaveAttribute('aria-valuetext', '3.2 MB of 12 MB · 26%');
    await expect(canvas.getByText('Paused · 28 MB of 46 MB · 62%')).toBeInTheDocument();
    await expect(canvas.getByText(/Completed/)).toBeInTheDocument();
    // A failed upload says why and drops the bar.
    await expect(canvas.getByText('Connection lost')).toBeInTheDocument();
    await expect(canvas.queryByRole('progressbar', { name: 'assets.zip' })).toBeNull();
  },
};

/** A simulated upload: start it, pause and resume it, let it finish. The screen reader hears "Uploading…", "paused", "uploaded" — never the percent. */
export const UploadFlow: Story = {
  name: 'Upload flow',
  render: function UploadFlowStory() {
    const [upload, setUpload] = useState<'uploading' | 'paused' | 'done' | undefined>(undefined);
    const [progress, setProgress] = useState(0);
    useEffect(() => {
      if (upload !== 'uploading') return;
      const id = setInterval(() => {
        setProgress((p) => {
          const next = Math.min(100, p + 4);
          if (next === 100) setUpload('done');
          return next;
        });
      }, 120);
      return () => clearInterval(id);
    }, [upload]);
    return (
      <div className="flex max-w-md flex-col gap-4">
        <Attachment
          variant="row"
          type="application/pdf"
          name="2024-my-portfolio.pdf"
          size={12_800_000}
          upload={upload}
          progress={progress}
          actions={
            upload === 'uploading' ? (
              <Button appearance="ghost" tone="neutral" size="sm" iconOnly aria-label="Pause upload" leftIcon={<Pause />} onClick={() => setUpload('paused')} />
            ) : upload === 'paused' ? (
              <Button appearance="ghost" tone="neutral" size="sm" iconOnly aria-label="Resume upload" leftIcon={<Play />} onClick={() => setUpload('uploading')} />
            ) : undefined
          }
        />
        <Button className="self-start" onClick={() => { setProgress(0); setUpload('uploading'); }}>
          {upload ? 'Upload again' : 'Upload'}
        </Button>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Upload' }));
    await waitFor(() => expect(canvas.getByRole('progressbar', { name: '2024-my-portfolio.pdf' })).toBeInTheDocument());
    await waitFor(() => expect(canvas.getByText('Uploading 2024-my-portfolio.pdf')).toBeInTheDocument());
    await userEvent.click(canvas.getByRole('button', { name: 'Pause upload' }));
    await waitFor(() => expect(canvas.getByText('2024-my-portfolio.pdf: upload paused')).toBeInTheDocument());
    await userEvent.click(canvas.getByRole('button', { name: 'Resume upload' }));
    await waitFor(() => expect(canvas.getByText('2024-my-portfolio.pdf uploaded')).toBeInTheDocument(), { timeout: 6000 });
    await expect(canvas.queryByRole('progressbar')).toBeNull();
  },
};
