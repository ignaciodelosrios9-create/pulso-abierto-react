import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchCryptos } from './cryptoService';

describe('cryptoService - fetchCryptos', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('devuelve las criptomonedas transformadas cuando la respuesta HTTP es exitosa', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        bitcoin: { usd: 50000 },
        ethereum: { usd: 3000 },
        solana: { usd: 150 },
      }),
    });

    vi.stubGlobal('fetch', mockFetch);

    const result = await fetchCryptos('usd');

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(result).toEqual([
      {
        id: 'bitcoin',
        name: 'Bitcoin',
        symbol: 'btc',
        price: 50000,
        isFavorite: false,
      },
      {
        id: 'ethereum',
        name: 'Ethereum',
        symbol: 'eth',
        price: 3000,
        isFavorite: false,
      },
      {
        id: 'solana',
        name: 'Solana',
        symbol: 'sol',
        price: 150,
        isFavorite: false,
      },
    ]);
  });

  it('lanza un error cuando la respuesta HTTP tiene ok: false', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    });

    vi.stubGlobal('fetch', mockFetch);

    await expect(fetchCryptos('usd')).rejects.toThrow(
      'Error HTTP 500: no se pudieron obtener las cotizaciones.',
    );
  });
});