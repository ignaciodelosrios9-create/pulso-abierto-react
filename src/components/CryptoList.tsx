import type { Crypto } from '../types/crypto';
import type { Currency } from '../types/api';
import CryptoCard from './CryptoCard';

interface CryptoListProps {
  cryptos: Crypto[];
  currency: Currency;
  onToggleFavorite: (id: string) => void;
}

function CryptoList({
  cryptos,
  currency,
  onToggleFavorite,
}: CryptoListProps) {
  if (cryptos.length === 0) {
    return (
      <p className="empty-message">
        No hay criptomonedas disponibles.
      </p>
    );
  }

  return (
    <div className="crypto-grid">
      {cryptos.map((crypto) => (
        <CryptoCard
          key={crypto.id}
          crypto={crypto}
          currency={currency}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default CryptoList;