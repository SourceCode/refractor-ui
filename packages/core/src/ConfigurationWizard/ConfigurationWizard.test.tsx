import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ConfigurationWizard } from './ConfigurationWizard';

const STEPS = [
  { id: 's1', title: 'Project Info', subtitle: 'Name & location', content: <div>Step 1 Body</div> },
  { id: 's2', title: 'Database', subtitle: 'Connection string', content: <div>Step 2 Body</div> },
  { id: 's3', title: 'Summary', content: <div>Step 3 Body</div> },
];

describe('ConfigurationWizard', () => {
  it('steps forward/backward and triggers Finish and Cancel callbacks', () => {
    const onFinish = vi.fn();
    const onCancel = vi.fn();

    render(<ConfigurationWizard steps={STEPS} onFinish={onFinish} onCancel={onCancel} />);

    expect(screen.getByText('Step 1 Body')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '< Back' })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Next >' }));
    expect(screen.getByText('Step 2 Body')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '< Back' }));
    expect(screen.getByText('Step 1 Body')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next >' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next >' }));
    expect(screen.getByText('Step 3 Body')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Finish' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});
