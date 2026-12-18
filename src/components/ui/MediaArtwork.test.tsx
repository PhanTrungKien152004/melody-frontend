import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import MediaArtwork from './MediaArtwork';

describe('MediaArtwork', () => {
  it('shows an accessible fallback when an image fails', () => {
    render(<MediaArtwork alt="Moonlight cover" src="/broken-cover.jpg" />);

    fireEvent.error(screen.getByRole('img', { name: 'Moonlight cover' }));

    expect(
      screen.getByRole('img', { name: 'Moonlight cover. Artwork unavailable' }),
    ).toBeInTheDocument();
  });

  it('tries to load again when the source changes', () => {
    const { rerender } = render(<MediaArtwork alt="Moonlight cover" src="/broken-cover.jpg" />);
    fireEvent.error(screen.getByRole('img', { name: 'Moonlight cover' }));

    rerender(<MediaArtwork alt="Moonlight cover" src="/replacement-cover.jpg" />);

    expect(screen.getByRole('img', { name: 'Moonlight cover' })).toHaveAttribute(
      'src',
      '/replacement-cover.jpg',
    );
  });
});
