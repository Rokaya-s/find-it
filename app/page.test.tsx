import { render, screen } from '@testing-library/react';
import type { ImgHTMLAttributes } from 'react';
import { describe, expect, it, vi } from 'vitest';

import Home from './page';

vi.mock('next/image', () => ({
  default: (props: ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...props} alt={props.alt ?? ''} />
  ),
}));

describe('Home page', () => {
  it('shows the default heading text', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', {
        name: /to get started, edit the page\.tsx file\./i,
      })
    ).toBeInTheDocument();
  });
});
