const getImagePrefix = () => {
  return process.env.NODE_ENV === "production"
    ? "/CryptoGo/"
    : "";
};

export { getImagePrefix };
 
