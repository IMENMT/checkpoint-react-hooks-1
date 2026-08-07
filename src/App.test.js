import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('navigates to a movie details page when a card is clicked', async () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  const user = userEvent.setup();
  await user.click(screen.getByRole('link', { name: /inception/i }));

  expect(screen.getByRole('heading', { name: /inception/i })).toBeInTheDocument();
  expect(screen.getByText(/a thief enters dreams to steal secrets/i)).toBeInTheDocument();
});
