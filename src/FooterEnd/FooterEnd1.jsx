import React, { useEffect, useState } from 'react';

const FooterEnd1 = () => {
  const [vhHeight, setVhHeight] = useState(0);

  useEffect(() => {
    const updateVh = () => {
      const vh = (481 / window.innerHeight) * 100;
      setVhHeight(vh);
    };

    updateVh();
    window.addEventListener('resize', updateVh);

    return () => {
      window.removeEventListener('resize', updateVh);
    };
  }, []);

  return (
    <div
      style={{
        height: `${vhHeight}vh`,
        width: '100%',
        margin: 0,
        padding: 0,
        backgroundColor: '#f5f5f5', // ✅ ONLY change
      }}
    />
  );
};

export default FooterEnd1;
