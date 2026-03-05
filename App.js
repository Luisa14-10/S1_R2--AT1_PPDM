import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.caixa1}></View>
      <View style={styles.caixa2}></View>
      <View style={styles.caixa3}></View>

      <StatusBar style="auto" />

    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',

    flexDirection: 'row', 
    justifyContent: 'space-evenly', 
    alignItems: 'center'
  },

  caixa1: {
    width: 80,
    height: 80,
    backgroundColor: 'pink'
  },

  caixa2: {
    width: 80,
    height: 80,
    backgroundColor: 'lightyellow'
  },

  caixa3: {
    width: 80,
    height: 80,
    backgroundColor: 'lightblue'
  }

});