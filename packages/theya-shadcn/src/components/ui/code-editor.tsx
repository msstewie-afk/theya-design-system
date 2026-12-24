'use client';

import { useEffect, useRef, useState, type ComponentProps, type CSSProperties } from 'react';
import { Compartment, EditorState, type Extension } from '@codemirror/state';
import {
  EditorView,
  crosshairCursor,
  drawSelection,
  dropCursor,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
  placeholder as placeholderExt,
  rectangularSelection,
} from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { HighlightStyle, StreamLanguage, bracketMatching, indentOnInput, syntaxHighlighting } from '@codemirror/language';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { tags as t } from '@lezer/highlight';
import { json } from '@codemirror/lang-json';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { shell } from '@codemirror/legacy-modes/mode/shell';
import { Button } from './button';
import { CopyAnimated } from './animated-icon';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip';
import { Badge } from './badge';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';

export interface CodeEditorProps extends Omit<ComponentProps<'div'>, 'onChange' | 'defaultValue'> {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /**
   * json, html, css, javascript / js / jsx, typescript / ts / tsx,
   * bash / shell / sh switch on highlighting. Anything else is only shown
   * in the header. The list stays narrow on purpose: add grammars as needed.
   */
  language?: string;
  /** Your own CodeMirror extensions, added next to the automatic grammar. */
  extensions?: Extension[];
  /** Shown in the header. */
  filename?: string;
  /** Copy button in the header. */
  copy?: boolean;
  copyLabel?: string;
  /** Clear button in the header. */
  clearable?: boolean;
  clearLabel?: string;
  /** Code area on a fixed dark surface whatever the page theme; the header stays themed. */
  inverse?: boolean;
  placeholder?: string;
  readOnly?: boolean;
  disabled?: boolean;
  /** Default 8rem. */
  minHeight?: string;
  maxHeight?: string;
}

/** Grammar for a language name, or null when it is not one we highlight. */
function grammarFor(language?: string): Extension | null {
  switch ((language ?? '').toLowerCase()) {
    case 'json':
      return json();
    case 'html':
      return html();
    case 'css':
      return css();
    case 'javascript':
    case 'js':
      return javascript();
    case 'jsx':
      return javascript({ jsx: true });
    case 'typescript':
    case 'ts':
      return javascript({ typescript: true });
    case 'tsx':
      return javascript({ typescript: true, jsx: true });
    case 'bash':
    case 'shell':
    case 'sh':
      return StreamLanguage.define(shell);
    default:
      return null;
  }
}

// Colours point at CSS variables the container sets per surface, so one
// highlight style serves both the themed and the inverse code area.
const highlight = HighlightStyle.define([
  { tag: t.tagName, color: 'var(--ce-tag)' },
  { tag: [t.attributeName, t.className], color: 'var(--ce-attribute)' },
  { tag: [t.keyword, t.unit, t.atom, t.function(t.variableName), t.typeName, t.definitionKeyword, t.modifier, t.controlKeyword], color: 'var(--ce-selector)' },
  { tag: [t.string, t.special(t.string), t.regexp], color: 'var(--ce-string)' },
  { tag: [t.number, t.bool, t.null], color: 'var(--ce-number)' },
  { tag: [t.comment, t.lineComment, t.blockComment, t.docComment], color: 'var(--ce-comment)', fontStyle: 'italic' },
  { tag: t.invalid, color: 'var(--ce-invalid)' },
]);

const baseTheme = EditorView.theme({
  '&': { color: 'var(--ce-text)', backgroundColor: 'var(--ce-bg)', fontSize: '13px' },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { fontFamily: 'var(--typography-font-family-code)', lineHeight: '1.6' },
  '.cm-content': { caretColor: 'transparent', padding: '10px 0' },
  '.cm-cursor, .cm-dropCursor': { borderLeftColor: 'var(--ce-accent)' },
  // The native selection stays transparent under the editor's own layer;
  // mixing the two gave a foreign colour while typing.
  '.cm-content ::selection': { backgroundColor: 'transparent' },
  '.cm-selectionBackground, &.cm-focused .cm-selectionBackground': {
    backgroundColor: 'color-mix(in srgb, var(--ce-accent) 28%, transparent)',
  },
  '.cm-gutters': { backgroundColor: 'transparent', color: 'var(--ce-comment)', border: 'none' },
  '.cm-activeLine': { backgroundColor: 'color-mix(in oklch, var(--ce-bg) 70%, transparent)' },
  '.cm-activeLineGutter': { backgroundColor: 'transparent', color: 'var(--ce-text)' },
  '.cm-matchingBracket, &.cm-focused .cm-matchingBracket': {
    backgroundColor: 'var(--ce-bracket)',
    outline: 'var(--ce-bracket-outline)',
  },
  '.cm-placeholder': { color: 'var(--ce-comment)' },
});

const SURFACE = {
  themed: {
    '--ce-text': 'var(--color-code-text)',
    '--ce-tag': 'var(--color-code-tag)',
    '--ce-attribute': 'var(--color-code-attribute)',
    '--ce-selector': 'var(--color-code-selector)',
    '--ce-string': 'var(--color-code-string)',
    '--ce-number': 'var(--color-code-number)',
    '--ce-comment': 'var(--color-code-comment)',
    '--ce-invalid': 'var(--color-code-invalid)',
    // Theme-reactive primary blue.
    '--ce-accent': 'var(--color-text-text-link)',
    '--ce-bracket': 'oklch(0.540079 0.197616 257.735 / 0.22)',
    '--ce-bracket-outline': '1px solid var(--color-border-border)',
    '--ce-bg': 'var(--color-code-bg)',
  },
  inverse: {
    '--ce-text': 'var(--color-code-text-inverse)',
    '--ce-tag': 'var(--color-code-tag-inverse)',
    '--ce-attribute': 'var(--color-code-attribute-inverse)',
    '--ce-selector': 'var(--color-code-selector-inverse)',
    '--ce-string': 'var(--color-code-string-inverse)',
    '--ce-number': 'var(--color-code-number-inverse)',
    '--ce-comment': 'var(--color-code-comment-inverse)',
    '--ce-invalid': 'var(--color-code-invalid-inverse)',
    // The page primary is barely visible on near-black: Luna's own light blue.
    '--ce-accent': 'var(--color-code-selector-inverse)',
    '--ce-bracket': 'oklch(0.730401 0.121253 245.307 / 0.35)',
    '--ce-bracket-outline': 'none',
    '--ce-bg': 'var(--color-code-bg-inverse)',
  },
} as const;

/** An editable code editor on CodeMirror 6, styled with Theya tokens. */
export function CodeEditor({
  value,
  defaultValue = '',
  onChange,
  language,
  extensions,
  filename,
  copy = false,
  copyLabel,
  clearable = false,
  clearLabel,
  inverse = false,
  placeholder,
  readOnly = false,
  disabled = false,
  minHeight = '8rem',
  maxHeight,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  ...props
}: CodeEditorProps) {
  const { t: m } = useTheyaI18n();
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const [empty, setEmpty] = useState(!(value ?? defaultValue));
  // The current text, for the copy button.
  const [docText, setDocText] = useState(value ?? defaultValue ?? '');
  // Copy feedback lives in the button's tooltip: the label on hover, then
  // "Copied" or "Failed to copy" for a moment after the click.
  const [copyState, setCopyState] = useState<'idle' | 'done' | 'failed'>('idle');
  const [copyHover, setCopyHover] = useState(false);

  const compartments = useRef({
    grammar: new Compartment(),
    custom: new Compartment(),
    editable: new Compartment(),
    hint: new Compartment(),
    label: new Compartment(),
  }).current;

  const editableExt = (ro: boolean, off: boolean) => [
    EditorView.editable.of(!ro && !off),
    EditorState.readOnly.of(ro || off),
  ];
  // The content is an explicit tab stop, so the scrolling area around it
  // can be reached by keyboard even when it is read-only.
  const labelExt = () =>
    EditorView.contentAttributes.of({
      tabindex: disabled ? '-1' : '0',
      ...(ariaLabel ? { 'aria-label': ariaLabel } : {}),
      ...(ariaLabelledby ? { 'aria-labelledby': ariaLabelledby } : {}),
      // Without a label from the caller the editor still needs a name (4.1.2).
      ...(!ariaLabel && !ariaLabelledby ? { 'aria-label': m.codeEditing.label } : {}),
      dir: 'ltr',
    });

  // Create once.
  useEffect(() => {
    if (!host.current) return;
    const grammar = grammarFor(language);
    const state = EditorState.create({
      doc: value ?? defaultValue,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightActiveLine(),
        history(),
        drawSelection(),
        dropCursor(),
        EditorState.allowMultipleSelections.of(true),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        rectangularSelection(),
        crosshairCursor(),
        // Tab indents; Escape then Tab leaves the editor (CodeMirror's tab focus mode).
        keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
        syntaxHighlighting(highlight),
        baseTheme,
        compartments.grammar.of(grammar ?? []),
        compartments.custom.of(extensions ?? []),
        compartments.editable.of(editableExt(readOnly, disabled)),
        compartments.hint.of(placeholder ? placeholderExt(placeholder) : []),
        compartments.label.of(labelExt()),
        EditorView.updateListener.of((u) => {
          if (!u.docChanged) return;
          const text = u.state.doc.toString();
          setEmpty(text.length === 0);
          setDocText(text);
          onChangeRef.current?.(text);
        }),
      ],
    });
    view.current = new EditorView({ state, parent: host.current });
    return () => {
      view.current?.destroy();
      view.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A value changed from outside replaces the document.
  useEffect(() => {
    const v = view.current;
    if (!v || value === undefined) return;
    const current = v.state.doc.toString();
    if (value !== current) v.dispatch({ changes: { from: 0, to: current.length, insert: value } });
  }, [value]);

  // Reconfigure on the fly.
  useEffect(() => {
    view.current?.dispatch({ effects: compartments.grammar.reconfigure(grammarFor(language) ?? []) });
  }, [language, compartments]);
  useEffect(() => {
    view.current?.dispatch({ effects: compartments.custom.reconfigure(extensions ?? []) });
  }, [extensions, compartments]);
  useEffect(() => {
    view.current?.dispatch({ effects: compartments.editable.reconfigure(editableExt(readOnly, disabled)) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [readOnly, disabled, compartments]);
  useEffect(() => {
    view.current?.dispatch({ effects: compartments.hint.reconfigure(placeholder ? placeholderExt(placeholder) : []) });
  }, [placeholder, compartments]);
  useEffect(() => {
    view.current?.dispatch({ effects: compartments.label.reconfigure(labelExt()) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ariaLabel, ariaLabelledby, disabled, m.codeEditing.label, compartments]);

  useEffect(() => {
    if (copyState === 'idle') return;
    const id = window.setTimeout(() => setCopyState('idle'), 1500);
    return () => window.clearTimeout(id);
  }, [copyState]);

  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(docText);
      setCopyState('done');
    } catch {
      setCopyState('failed');
    }
  };

  const doClear = () => {
    const v = view.current;
    if (!v) return;
    v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: '' } });
    // The Clear button disables itself once the editor is empty, which would
    // drop focus to the body (2.4.3); keep the user in the editor instead.
    v.focus();
  };

  const hasHeader = Boolean(filename || language || copy || clearable);

  return (
    <div data-slot="code-editor"
      {...props}
      className={cn(
        'theya-code-editor flex flex-col overflow-hidden rounded-[var(--size-border-radius-border-radius-xl)] border border-[var(--color-border-border)] text-body-s shadow-elevation-sm transition-[border-color,box-shadow]',
        inverse ? 'bg-[var(--color-code-bg-inverse)]' : 'bg-[var(--color-code-bg)]',
        !disabled && 'hover:not-focus-within:border-[var(--color-border-border-primary-hover)] focus-within:border-[var(--color-border-border-primary)] focus-within:focus-ring',
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
      aria-disabled={disabled || undefined}
    >
      {hasHeader && (
        <div className="flex items-center gap-3 border-b border-[var(--color-border-border-subtler)] bg-[var(--color-bg-surface-bg-surface)] px-3 py-2">
          <div className="flex min-w-0 flex-1 items-baseline gap-2">
            {filename && <span className="truncate font-mono text-body-m [font-weight:500] text-[var(--color-text-text)]">{filename}</span>}
            {language && (
              <Badge tone="info" className="h-6 shrink-0 rounded-[3px] px-2 uppercase">
                {language}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1">
            {clearable && (
              <Button size="sm" appearance="ghost" tone="primary" disabled={empty || readOnly || disabled} onClick={doClear}>
                {clearLabel ?? m.common.clear}
              </Button>
            )}
            {copy && (
              <Tooltip open={copyState !== 'idle' || copyHover} onOpenChange={setCopyHover}>
                <TooltipTrigger asChild>
                  <Button size="sm" appearance="ghost" tone="neutral" iconOnly aria-label={copyLabel ?? m.codeEditing.copy} onClick={doCopy}>
                    <CopyAnimated trigger="active" active={copyState === 'done'} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent
                  tone={copyState === 'done' ? 'success' : copyState === 'failed' ? 'danger' : 'neutral'}
                  // Escape dismisses the "Copied" feedback too, not only the hover label (1.4.13).
                  onEscapeKeyDown={() => {
                    setCopyState('idle');
                    setCopyHover(false);
                  }}
                >
                  {copyState === 'done' ? m.common.copied : copyState === 'failed' ? m.common.copyFailed : (copyLabel ?? m.codeEditing.copy)}
                </TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>
      )}
      <div
        dir="ltr"
        ref={host}
        className="flex flex-col overflow-auto bg-[var(--ce-bg)] [&_.cm-editor]:flex-1"
        style={{ ...(inverse ? SURFACE.inverse : SURFACE.themed), minHeight, maxHeight } as CSSProperties}
      />
    </div>
  );
}
