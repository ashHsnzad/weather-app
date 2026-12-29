export const reOrder = (fromIndex, toIndex, arr) => {
  const newArr = [...arr];
  const [clicked] = newArr.splice(fromIndex, 1);
  newArr.splice(toIndex, 0, clicked);
  return newArr;
};
