import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders shopping cart heading', () => {
  render(<App />);
  const heading = screen.getByText(/ReactJS Shopping Cart/i);
  expect(heading).toBeInTheDocument();
});


