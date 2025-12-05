import { View, Image } from 'react-native';
import React from 'react';

const Fallback = () => {
  return (
    <View>
      <Image
        source={require('../../assets/image.png')}
        style={{ height: 400, width: 400 }}
      />
    </View>
  );
};

export default Fallback;
