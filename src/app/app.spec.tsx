import { render } from '@testing-library/react';

import App from './app';

// Swap in a loader-free route tree so the test doesn't hit Contentful.
vi.mock('./routes', () => ({
  routes: [{ path: '/', element: <h1>Home</h1> }],
}));

describe('App', () => {
  it('should render successfully', () => {
    const { getByRole } = render(<App />);
    expect(getByRole('heading', { name: 'Home' })).toBeTruthy();
  });
});
