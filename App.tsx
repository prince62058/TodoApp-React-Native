import { View } from 'react-native'
import React from 'react'
import { PaperProvider } from 'react-native-paper';
import TodoApp from './src/Components/TodoApp';

const App = () => {
  return (
    <PaperProvider>
      <View style={{flex:1}}>
       <TodoApp/>
      </View>
    </PaperProvider>
  )
}

export default App