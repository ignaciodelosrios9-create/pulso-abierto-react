import { Link, useParams } from 'react-router-dom';
import { initialCryptos } from '../data/cryptos';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { formatCurrency } from '../utils/formatCurrency';

function CryptoDetailPage() {
  const { id } = useParams();

  const crypto = initialCryptos.find((item) => item.id === id);

  // Selectores de Zustand: este componente solo escucha si esta cripto es favorita
  const isFavorite = useFavoritesStore((state) =>
    id ? state.favorites.includes(id) : false,
  );
  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite,
  );

  if (!crypto) {
    return (
      <main className="container main-content">
        <section className="query-panel">
          <h1>Criptomoneda no encontrada</h1>
          <p>
            No encontramos una criptomoneda con el identificador solicitado.
          </p>
          <Link to="/" className="secondary-button">
            Volver a cotizaciones
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="container main-content">
      <section className="intro">
        <p className="eyebrow">DETALLE DE COTIZACIÓN</p>
        <h1>{crypto.name}</h1>
        <p className="intro-text">
          Información de la criptomoneda seleccionada.
        </p>
      </section>

      <section className="query-panel">
        <h2>{crypto.name}</h2>

        <p>
          <strong>Identificador:</strong> {crypto.id}
        </p>

        <p>
          <strong>Símbolo:</strong> {crypto.symbol.toUpperCase()}
        </p>

        <p>
          
          <strong>Precio:</strong>{' '}
          {formatCurrency(crypto.price, 'usd')}
        
        </p>

        <p>
          <strong>Favorita:</strong> {isFavorite ? 'Sí' : 'No'}
        </p>

        <div
          style={{
            display: 'flex',
            gap: '0.75rem',
            flexWrap: 'wrap',
            marginTop: '1rem',
          }}
        >
          <button
            type="button"
            className="secondary-button"
            aria-pressed={isFavorite}
            onClick={() => toggleFavorite(crypto.id)}
          >
            {isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          </button>

          <Link to="/" className="secondary-button">
            Volver a cotizaciones
          </Link>
        </div>
      </section>
    </main>
  );
}

export default CryptoDetailPage;