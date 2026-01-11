import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { describe, it, expect } from 'vitest';

describe('App', () => {
  it('renders the home page', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText("Page d'accueil")).toBeInTheDocument();
  });

  it('renders the auth page', () => {
    render(
      <MemoryRouter initialEntries={['/auth']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText("Page d'authentification")).toBeInTheDocument();
  });

  it('renders the editor page', () => {
    render(
      <MemoryRouter initialEntries={['/editor']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText("Page de l'éditeur de CV")).toBeInTheDocument();
  });
});
