import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';

import Portfolio from './portfolio';
import { portfolioLoader } from './portfolio-store';

const PORTFOLIO = {
  title: 'Portfolio',
  header: 'Erik J Brown',
  body: 'Some **markdown** with a [link](https://example.com).',
};

describe('Portfolio', () => {
  it('renders the loader data as a heading and markdown', async () => {
    const router = createMemoryRouter([
      {
        path: '/',
        element: <Portfolio />,
        loader: () => ({ payload: PORTFOLIO }),
      },
    ]);
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole('heading', { name: 'Erik J Brown' }),
    ).toBeTruthy();
    expect(screen.getByText('markdown').tagName).toBe('STRONG');
    expect(
      screen.getByRole('link', { name: 'link' }).getAttribute('href'),
    ).toBe('https://example.com');
  });
});

describe('portfolioLoader', () => {
  afterEach(() => sessionStorage.clear());

  it('returns the cached portfolio without calling Contentful', async () => {
    sessionStorage.setItem('portfolio', JSON.stringify(PORTFOLIO));
    vi.spyOn(console, 'info').mockImplementation(() => undefined);

    await expect(portfolioLoader()).resolves.toEqual({ payload: PORTFOLIO });
  });
});
