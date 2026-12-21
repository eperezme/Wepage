import React, { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';

function Tilt(props) {
  const { options, ...rest } = props;
  const tilt = useRef(null);

  useEffect(() => {
    const node = tilt.current;
    if (!node) return;
    VanillaTilt.init(node, options);
    return () => {
      if (node.vanillaTilt) {
        node.vanillaTilt.destroy();
      }
    };
  }, [options]);

  return <div ref={tilt} {...rest} />;
}

Tilt.defaultProps = {
  options: {
    scale: 1,
    speed: 1000,
    max: 1.5
  }
};

export default Tilt;