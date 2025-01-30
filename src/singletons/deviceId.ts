const createDeviceIdSingleton = (() => {
  let deviceId = ''; // Encapsulated state

  const getDeviceId = () => deviceId;

  const setDeviceId = (value: string) => {
    if (!(value && typeof value === 'string')) {
      throw new Error('setDeviceId: Provide a valid string value');
    }
    deviceId = value;
  };

  return () => ({ getDeviceId, setDeviceId }); // Always return the same instance
})();

export default createDeviceIdSingleton();
