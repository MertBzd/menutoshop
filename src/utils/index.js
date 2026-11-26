export const humanizeFileSize = bytes => {
  if (typeof bytes !== 'number' || Number.isNaN(bytes) || !Number.isFinite(bytes)) {
    return bytes;
  }

  if (bytes < 0) {
    return bytes;
  }

  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let power = 0;

  while (bytes >= 1024 && power < units.length - 1) {
    // eslint-disable-next-line no-param-reassign
    bytes /= 1024;
    power++;
  }

  const formattedBytes = Number(bytes.toFixed(2));
  return `${formattedBytes} ${units[power]}`;
};
