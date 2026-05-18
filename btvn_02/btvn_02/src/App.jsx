import Counter from './Counter'
import RegisterForm from './RegisterForm';
import TodoApp from './TodoApp';

function App() {

  return (
    <>
      <h2>Bài 1: Bộ đếm đa chức năng</h2>
      <Counter />
      <hr />
      <h2>Bài 2: Form đăng ký có validation</h2>
      <RegisterForm />
      <hr />
      <h2>Bài 3: Danh sách Todo với filte</h2>
      <TodoApp />
    </>
  )
}

export default App;