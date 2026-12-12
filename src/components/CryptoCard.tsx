import { Link } from 'react-router-dom';
import type { Crypto } from '../types/crypto';
import type { Currency } from '../types/api';
import { formatCurrency } from '../utils/formatCurrency';

interface CryptoCardProps {
  crypto: Crypto;
  currency: Currency;
  onToggleFavorite: (id: string) => void;
}

function CryptoCard({
  crypto,
  currency,
  onToggleFavorite,
}: CryptoCardProps) {
  return (
    <article className="crypto-card">
      <div className="crypto-card-header">
        <div>
          <h3 className="crypto-name">{crypto.name}</h3>
          <p className="crypto-symbol">
            {crypto.symbol.toUpperCase()}
          </p>
        </div>

        <span className="brand-icon" aria-hidden="true">
          ↗
        </span>
      </div>

      <p className="crypto-price-label">Precio actual</p>

      <p className="crypto-price">
        {formatCurrency(crypto.price, currency)}
      </p>

      <div className="card-actions">
        <Link
          to={`/criptomonedas/${crypto.id}`}
          className="secondary-button"
        >
          Ver detalle
        </Link>

        <button
          type="button"
          className="secondary-button"
          onClick={() => onToggleFavorite(crypto.id)}
          aria-pressed={crypto.isFavorite}
        >
          {crypto.isFavorite ? 'Quitar favorita' : 'Marcar favorita'}
        </button>
      </div>
    </article>
  );
}

export default CryptoCard;