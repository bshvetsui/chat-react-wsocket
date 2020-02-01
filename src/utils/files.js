export const isImage = file =>
  Boolean(file?.type && file.type.startsWith('image/'));
