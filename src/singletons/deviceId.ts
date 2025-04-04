const deviceIDSingleton = () => {
  let deviceId = '';

  const getDeviceId = () => deviceId;
  const setDeviceId = (value: string) => {
    if (!(value && typeof value === 'string')) {
      throw new Error('setDeviceId: Provide a valid string value');
    }
    deviceId = value;
  };

  return { getDeviceId, setDeviceId };
};

export default deviceIDSingleton();
