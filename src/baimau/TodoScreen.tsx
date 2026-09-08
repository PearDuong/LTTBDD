import React, { createContext, memo, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Switch,
  TouchableOpacity,
} from 'react-native';

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

type State = {
  todos: Todo[];
};

type Action =
  | { type: 'ADD_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'DELETE_TODO'; payload: string };

const initialState: State = {
  todos: [
    { id: '1', title: 'Học React Native', completed: false },
    { id: '2', title: 'Làm bài tập Chapter 3', completed: true },
  ],
};

function todoReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_TODO':
      if (!action.payload.trim()) return state;
      const newTodo: Todo = {
        id: Date.now().toString(),
        title: action.payload,
        completed: false,
      };
      return { ...state, todos: [newTodo, ...state.todos] };

    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
        ),
      };

    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload),
      };

    default:
      return state;
  }
}

// Component con hiển thị từng công việc được tối ưu bằng React.memo
type TodoItemProps = {
  item: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  isDarkMode: boolean;
};

const TodoItem = memo(function TodoItem({ item, onToggle, onDelete, isDarkMode }: TodoItemProps) {
  return (
    <View style={[styles.todoItem, isDarkMode ? styles.darkItem : styles.lightItem]}>
      <TouchableOpacity onPress={() => onToggle(item.id)} style={styles.todoTextContainer}>
        <Text style={[styles.todoText, item.completed && styles.completedText, { color: isDarkMode ? '#fff' : '#000' }]}>
          {item.completed ? '✓ ' : '○ '} {item.title}
        </Text>
      </TouchableOpacity>
      <Button title="Xóa" color="#d9534f" onPress={() => onDelete(item.id)} />
    </View>
  );
});

// Context Theme nội bộ cho màn hình tổng hợp
const TodoThemeContext = createContext({
  isDarkMode: false,
  toggleTheme: () => {},
});

export default function TodoScreen() {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [textInput, setTextInput] = useState('');
  const [keyword, setKeyword] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = useCallback(() => {
    setIsDarkMode(prev => !prev);
  }, []);

  // Bước 7: Dùng useEffect theo dõi số lượng công việc
  useEffect(() => {
    console.log(`Danh sách hiện có ${state.todos.length} công việc`);
  }, [state.todos.length]);

  // Bước 5: Dùng useMemo lọc công việc theo từ khóa
  const filteredTodos = useMemo(() => {
    return state.todos.filter(todo =>
      todo.title.toLowerCase().includes(keyword.trim().toLowerCase())
    );
  }, [state.todos, keyword]);

  // Bước 5: Dùng useMemo tính số công việc chưa hoàn thành
  const pendingCount = useMemo(() => {
    return state.todos.filter(todo => !todo.completed).length;
  }, [state.todos]);

  // Bước 6: Dùng useCallback tạo hàm xử lý truyền xuống component con
  const handleAddTodo = useCallback(() => {
    if (!textInput.trim()) return;
    dispatch({ type: 'ADD_TODO', payload: textInput });
    setTextInput('');
  }, [textInput]);

  const handleToggleTodo = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  }, []);

  const handleDeleteTodo = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TODO', payload: id });
  }, []);

  return (
    <TodoThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      <View style={[styles.container, { backgroundColor: isDarkMode ? '#222' : '#fff' }]}>
        <View style={styles.headerRow}>
          <Text style={[styles.headerTitle, { color: isDarkMode ? '#fff' : '#333' }]}>Quản lý công việc</Text>
          <View style={styles.themeSwitch}>
            <Text style={{ color: isDarkMode ? '#fff' : '#333', fontSize: 12 }}>Tối</Text>
            <Switch value={isDarkMode} onValueChange={toggleTheme} />
          </View>
        </View>

        {/* Ô nhập thêm công việc mới */}
        <View style={styles.inputRow}>
          <TextInput
            style={[styles.input, { color: isDarkMode ? '#fff' : '#000', borderColor: isDarkMode ? '#555' : '#ccc' }]}
            value={textInput}
            onChangeText={setTextInput}
            placeholder="Thêm công việc mới..."
            placeholderTextColor="#888"
          />
          <Button title="Thêm" onPress={handleAddTodo} />
        </View>

        {/* Ô tìm kiếm */}
        <TextInput
          style={[styles.input, { color: isDarkMode ? '#fff' : '#000', borderColor: isDarkMode ? '#555' : '#ccc' }]}
          value={keyword}
          onChangeText={setKeyword}
          placeholder="Tìm kiếm công việc..."
          placeholderTextColor="#888"
        />

        {/* Hiển thị số lượng chưa hoàn thành */}
        <Text style={[styles.counterText, { color: isDarkMode ? '#aaa' : '#666' }]}>
          Số công việc chưa hoàn thành: {pendingCount}
        </Text>

        <FlatList
          data={filteredTodos}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TodoItem
              item={item}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
              isDarkMode={isDarkMode}
            />
          )}
          ListEmptyComponent={<Text style={styles.emptyText}>Không tìm thấy công việc nào</Text>}
        />
      </View>
    </TodoThemeContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  themeSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  counterText: {
    fontSize: 14,
    fontWeight: '600',
  },
  todoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 8,
  },
  darkItem: {
    backgroundColor: '#333',
    borderColor: '#444',
  },
  lightItem: {
    backgroundColor: '#f9f9f9',
  },
  todoTextContainer: {
    flex: 1,
  },
  todoText: {
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 20,
  },
});