// Deprem büyüklüğüne (mag) göre rozet rengini döndürür
export function magRengi(mag) {
  if (mag < 3) {
    return 'green';
  }
  if (mag < 4) {
    return 'orange';
  }
  return 'red';
}

// Unix saniye cinsinden zamanı "x dk önce" biçimine çevirir
export function zamanOnce(created_at) {
  const fark = Math.floor(Date.now() / 1000) - created_at;
  if (fark < 60) {
    return fark + ' sn önce';
  }
  if (fark < 3600) {
    return Math.floor(fark / 60) + ' dk önce';
  }
  if (fark < 86400) {
    return Math.floor(fark / 3600) + ' saat önce';
  }
  return Math.floor(fark / 86400) + ' gün önce';
}
