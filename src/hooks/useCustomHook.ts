import { useDispatch, useSelector } from 'react-redux';

const useCustomHook = () => {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.data);

  return { data, dispatch };
};

export default useCustomHook;