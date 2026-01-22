import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./store/usersSlice";

function App() {
  const dispatch = useDispatch();
  const { list, status } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  return (
    <div>
      <h1>Todo list (Redux Toolkit)</h1>

      {status === "loading" && <p>Загрузка...</p>}

      {list.map((user) => (
        <div key={user.id}>
          <input type="checkbox" />
          <span>{user.name}</span>
        </div>
      ))}
    </div>
  );
}

export default App;
