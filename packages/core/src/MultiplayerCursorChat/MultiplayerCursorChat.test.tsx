import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { MultiplayerCursorChat } from './index';

describe('MultiplayerCursorChat', () => {
  it('renders collaborator cursors, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(MultiplayerCursorChat.displayName).toBe('MultiplayerCursorChat');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            MultiplayerCursorChat: { className: 'theme-cursor-chat', style: { opacity: '0.96' } },
          },
        }}
      >
        <MultiplayerCursorChat ref={ref} className="local-cursor-chat" data-testid="cc-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('cc-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-multiplayer-cursor-chat', 'theme-cursor-chat', 'local-cursor-chat');
    expect(screen.getByText('Maya')).toBeInTheDocument();
    expect(screen.getByText('Check contrast here!')).toBeInTheDocument();
  });

  it('opens quick chat with / shortcut, submits with IME-safe Enter, and closes with Escape', () => {
    const onSendQuickChat = vi.fn<(msg: string) => void>();
    render(<MultiplayerCursorChat onSendQuickChat={onSendQuickChat} data-testid="cc-stage" />);

    const root = screen.getByTestId('cc-stage');
    fireEvent.keyDown(root, { key: '/' });
    const input = screen.getByLabelText('Cursor quick chat message');
    expect(input).toBeInTheDocument();

    fireEvent.change(input, { target: { value: 'Looks crisp!' } });

    // IME composing Enter is ignored
    const composing = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true });
    Object.defineProperty(composing, 'isComposing', { value: true });
    fireEvent(input, composing);
    expect(onSendQuickChat).not.toHaveBeenCalled();

    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onSendQuickChat).toHaveBeenCalledWith('Looks crisp!');
    expect(screen.getByTestId('local-cursor-bubble')).toHaveTextContent('You: Looks crisp!');

    fireEvent.keyDown(input, { key: 'Escape' });
    expect(screen.queryByLabelText('Cursor quick chat message')).not.toBeInTheDocument();

    // Toggle open/close via button and send via Send button
    fireEvent.click(screen.getByRole('button', { name: 'Open / Chat' }));
    const input2 = screen.getByLabelText('Cursor quick chat message');
    fireEvent.change(input2, { target: { value: 'Ship it!' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send cursor chat' }));
    expect(onSendQuickChat).toHaveBeenLastCalledWith('Ship it!');
    fireEvent.click(screen.getByRole('button', { name: 'Close / Chat' }));
    expect(screen.queryByLabelText('Cursor quick chat message')).not.toBeInTheDocument();
  });

  it('handles disabled state and renders XSS collaborator messages literally', () => {
    const onSendQuickChat = vi.fn<(msg: string) => void>();
    const xss = '<script>window.__cc=1</script>';
    render(
      <MultiplayerCursorChat
        cursors={[{ id: 'x', name: 'Mallory', xPercent: 20, yPercent: 20, tone: 'primary', message: xss }]}
        disabled
        aria-label="Custom cursor chat"
        onSendQuickChat={onSendQuickChat}
        data-testid="cc-disabled"
      />
    );
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByText(xss)).toBeInTheDocument();
    fireEvent.keyDown(screen.getByTestId('cc-disabled'), { key: '/' });
    expect(screen.queryByLabelText('Cursor quick chat message')).not.toBeInTheDocument();
  });
});
