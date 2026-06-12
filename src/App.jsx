import './App.css'
import Todo from './components/Todo'
import{Provider} from "react-redux"
import {store} from "./app/store"
import AddTodo from './components/AddTodo'

function App() {

  return (
    <>
    <Provider store={store}>
      <AddTodo></AddTodo>
      <Todo></Todo>
      </Provider>
    </>
  )
}

export default App
