import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './HomePage';
import { fetchCryptos } from '../services/cryptoService';
import { useFavoritesStore } from '../store/useFavoritesStore';
import type { Crypto } from '../types/crypto';

vi.mock('../services/cryptoService', () => ({
  fetchCryptos: vi.fn(),
}));

const mockedFetchCryptos = vi.mocked(fetchCryptos);

const mockBitcoin: Crypto = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'btc',
  price: 50000,
  isFavorite: false,
};

const mockEthereum: Crypto = {
  id: 'ethereum',
  name: 'Ethereum',
  symbol: 'eth',
  price: 3000,
  isFavorite: false,
};

function renderHomePage() {
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
}

describe('HomePage - comportamientos observables', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    useFavoritesStore.setState({ favorites: [] });
  });

  it('Caso A: permite marcar y desmarcar una criptomoneda como favorita reflejando el cambio en la interfaz', async () => {
    const user = userEvent.setup();
    mockedFetchCryptos.mockResolvedValueOnce([mockBitcoin]);

    renderHomePage();

    const markButton = await screen.findByRole('button', {
      name: /marcar.*favorita/i,
    });
    expect(screen.getByText(/favoritos guardados:\s*0/i)).toBeInTheDocument();

    await user.click(markButton);

    const unmarkButton = screen.getByRole('button', {
      name: /quitar.*favorita/i,
    });
    expect(unmarkButton).toBeInTheDocument();
    expect(screen.getByText(/favoritos guardados:\s*1/i)).toBeInTheDocument();

    await user.click(unmarkButton);

    expect(
      screen.getByRole('button', { name: /marcar.*favorita/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/favoritos guardados:\s*0/i)).toBeInTheDocument();
  });

  it('Caso B: muestra el estado de carga y luego los resultados exitosos de la consulta', async () => {
    let resolveRequest!: (value: Crypto[]) => void;
    const pendingPromise = new Promise<Crypto[]>((resolve) => {
      resolveRequest = resolve;
    });

    mockedFetchCryptos.mockReturnValueOnce(pendingPromise);

    renderHomePage();

    expect(screen.getByRole('status')).toHaveTextContent(
      /consultando cotizaciones/i,
    );

    resolveRequest([mockBitcoin, mockEthereum]);

    expect(await screen.findByText('Bitcoin')).toBeInTheDocument();
    expect(screen.getByText('Ethereum')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(
      /se encontraron 2 criptomonedas/i,
    );
  });

  it('Caso C: muestra un mensaje de error con acción de reintento y recupera los datos al reintentar', async () => {
    const user = userEvent.setup();
    mockedFetchCryptos
      .mockRejectedValueOnce(new Error('No se pudo conectar con el servidor.'))
      .mockResolvedValueOnce([mockBitcoin]);

    renderHomePage();

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('No se pudo conectar con el servidor.');

    const retryButton = screen.getByRole('button', { name: /reintentar/i });
    await user.click(retryButton);

    expect(await screen.findByText('Bitcoin')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(mockedFetchCryptos).toHaveBeenCalledTimes(2);
  });
});