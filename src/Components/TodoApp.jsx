import {Alert,Dimensions,FlatList,Pressable,StyleSheet,Text,TextInput,View,} from 'react-native';
import React, { useEffect, useState } from 'react';
import { IconButton } from 'react-native-paper';
import Fallback from './Fallback';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Storage_key = 'my_todoList';

const TodoApp = () => {
  const [todo, setTodo] = useState('');
  const [todoList, setTodoList] = useState([]);
  const [editedTodo, SetEditedToDo] = useState(null);

  const [searchText, setSearchText] = useState('');
  const [filteredList, setFilteredList] = useState([]);

  useEffect(() => {
    loadStorage();
  }, []);

  useEffect(() => {
    saveToStorage(todoList);
    setFilteredList(todoList);
  }, [todoList]);

  useEffect(() => {
    if (searchText.trim() === '') {
      setFilteredList(todoList);
    } else {
      const filtered = todoList.filter(item =>
        item.title.toLowerCase().startsWith(searchText.toLowerCase()),
      );
      setFilteredList(filtered);
    }
  }, [searchText]);

  const loadStorage = async () => {
    try {
      const jsonvalue = await AsyncStorage.getItem(Storage_key);
      if (jsonvalue != null) {
        const list = JSON.parse(jsonvalue);
        setTodoList(list);
        setFilteredList(list);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to Load Data');
    }
  };

  const saveToStorage = async list => {
    try {
      await AsyncStorage.setItem(Storage_key, JSON.stringify(list));
    } catch (error) {
      Alert.alert('Error', 'Failed to save Data');
    }
  };


  //Add todo
  const handleAddTodo = () => {
    if (todo === '') return;
    const newList = [...todoList, { id: Date.now().toString(), title: todo }];
    setTodoList(newList);
    setTodo('');
  };

  //Delete Todo
  const deleteTodo = id => {
    let newList = todoList.filter(item => item.id !== id);
    setTodoList(newList);
  };

  //Set Edit to update
  const startEdit = item => {
    SetEditedToDo(item);
    setTodo(item.title);
  };

  //Update Todo
  const updateTodo = () => {
    const updatedtodo = todoList.map(item => {
      if (item.id === editedTodo.id) {
        return { ...item, title: todo };
      }
      return item;
    });
 

    //list clear or updated todo
    setTodoList(updatedtodo);
    setTodo('');
    SetEditedToDo(null);
  };

  const renderTodos = ({ item }) => {
    return (
      <View style={{ backgroundColor: '#8585e6ff',borderRadius: 6,padding: 20,marginBottom: 12,margin: 7,}}>
        <View style={{flexDirection: 'row',justifyContent: 'space-between', alignItems: 'center',}}>
          <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>
            {item.title}
          </Text>

          <View style={{ flexDirection: 'row', gap: 5 }}>
            <IconButton icon={'pencil'} onPress={() => startEdit(item)} />
            <IconButton icon={'trash-can'}onPress={() => deleteTodo(item.id)}/>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Todo App</Text>
      </View>

      {/* Search box */}
      <TextInput style={{ borderWidth: 2, borderColor: '#8585e6ff', borderRadius: 12, padding: 20, height: 70, margin: 20,}}
        placeholder="Search your Todos..."
        value={searchText}
        onChangeText={setSearchText}/>

      {/* Input */}
      <TextInput style={{borderWidth: 2,borderColor: '#8585e6ff',borderRadius: 12,padding: 20,height: 70,margin: 20,}} placeholder="Enter your Task" value={todo}onChangeText={setTodo}/>
      {/* ADD / UPDATE */}
      {editedTodo ? (
        <Pressable style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: 'black', borderRadius: 6, padding: 20, margin: 10,}}onPress={updateTodo} >
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white' }}>
            Update Todo
          </Text>
        </Pressable>
      ) : (
        <Pressable style={{   justifyContent: 'center',alignItems: 'center',backgroundColor: 'black',borderRadius: 6,padding: 20,margin: 10,}}
         onPress={handleAddTodo}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white' }}>
            Add Task
          </Text>
        </Pressable>
      )}

      {/* TODO LIST */}
      <FlatList style={{ flex: 1 }} data={filteredList} renderItem={renderTodos} keyExtractor={item => item.id}/>

      {filteredList.length <= 0 && <Fallback />}
      
    </View>
  );
};

export default TodoApp;

const styles = StyleSheet.create({
  header: {
    height: 140,
    width: Dimensions.get('screen').width,
    backgroundColor: '#8585e6ff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 150,
    borderRadius: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: 1.5,
  },
});
