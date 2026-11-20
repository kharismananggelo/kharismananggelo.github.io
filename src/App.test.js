import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.IntersectionObserver = window.IntersectionObserver || class {
    observe() {} unobserve() {} disconnect() {}
  };
});

test('renders the hero, all four projects and the contact email', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Kharisman');
  ['SIK Hang Nadim', 'Sidontaq', 'Money Tracker', 'BelaKoding Wiki'].forEach((n) => {
    expect(screen.getByText(n)).toBeInTheDocument();
  });
  expect(screen.getByRole('link', { name: /khrsmn123@gmail.com/i })).toHaveAttribute('href', 'mailto:khrsmn123@gmail.com');
});
