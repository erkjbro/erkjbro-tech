import { render } from '@testing-library/react';

import App from './app';

// Swap in a loader-free route tree so the test doesn't hit Contentful.
vi.mock('./routes', async () => {
  const { createElement } = await import('react');
  return {
    routes: [{ path: '/', element: createElement('h1', null, 'Home') }],
  };
});

describe('App', () => {
  it('should render successfully', () => {
    const { getByRole } = render(<App />);
    expect(getByRole('heading', { name: 'Home' })).toBeTruthy();
  });
});
