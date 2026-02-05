import React from 'react';
import { render, screen } from '@testing-library/react';
import Menu from '../components/Menu';

test('renders menu items', () => {
  const items = [{ id: '1', name: 'Test', description: 'd', price: 1, image: '' }];
  render(<Menu items={items} onAdd={() => {}} />);
  expect(screen.getByText(/Test/)).toBeInTheDocument();
});
