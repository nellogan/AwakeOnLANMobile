import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { DeviceProvider } from '@/contexts/DeviceContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { TabNavigator } from '@/components/TabNavigator';
import { CustomHeader } from '@/components/CustomHeader';
import { MenuModal } from '@/components/MenuModal';
import { View, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const App = () => {
  const [isModalVisible, setModalVisible] = useState<boolean>(false);

  return (
    <ThemeProvider>
      <NavigationContainer>
        <DeviceProvider>
          <View style={styles.container}>
            <CustomHeader onMenuPress={() => setModalVisible(true)} />
            <MenuModal
              visible={isModalVisible}
              onClose={() => setModalVisible(false)}
            />
            <TabNavigator />
          </View>
        </DeviceProvider>
      </NavigationContainer>
    </ThemeProvider>
  );
};

export default App;
