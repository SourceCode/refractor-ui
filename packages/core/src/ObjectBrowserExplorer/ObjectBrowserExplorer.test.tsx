import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ObjectBrowserExplorer } from './ObjectBrowserExplorer';

const NAMESPACES = [
  {
    id: 'ns-core',
    name: '@refractor-ui/core',
    types: [
      {
        id: 't-pool',
        name: 'OpticalShaderPool',
        kind: 'class' as const,
        members: [
          {
            id: 'm-reg',
            name: 'register',
            signature: 'register(canvas: HTMLCanvasElement, kind: OpticalShaderKind): string',
            summary: 'Attaches a target canvas to the shared WebGL shader context.',
          },
        ],
      },
    ],
  },
  {
    id: 'ns-motion',
    name: '@refractor-ui/motion',
    types: [
      {
        id: 't-spring',
        name: 'SpringPhysicsConfig',
        kind: 'interface' as const,
        members: [
          {
            id: 'm-stiff',
            name: 'stiffness',
            signature: 'stiffness: number',
            summary: 'Spring tension in N/m.',
          },
        ],
      },
    ],
  },
];

describe('ObjectBrowserExplorer', () => {
  it('browses namespaces, types, and members while updating the documentation summary pane', () => {
    const onSelectMember = vi.fn();
    render(<ObjectBrowserExplorer namespaces={NAMESPACES} onSelectMember={onSelectMember} />);

    expect(screen.getByText(/Attaches a target canvas/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '@refractor-ui/motion' }));
    expect(screen.getByText('Spring tension in N/m.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'stiffness' }));
    expect(onSelectMember).toHaveBeenCalledWith(NAMESPACES[1]!.types[0]!.members[0]);
  });
});
