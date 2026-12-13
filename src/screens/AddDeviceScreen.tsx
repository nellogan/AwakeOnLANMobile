import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDeviceContext } from '@/contexts/DeviceContext';
import { DeviceForm } from '@/components/DeviceForm';
import { useBaseStyles } from '@/styles/base';

export const AddDeviceScreen = () => {
  const { addDevice } = useDeviceContext();
  const styles = useBaseStyles();

  return (
    <SafeAreaView style={styles.container}>
      <DeviceForm onSubmit={addDevice} title={'Add Device'} />
    </SafeAreaView>
  );
};
