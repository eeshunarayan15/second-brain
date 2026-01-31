export const random = (len:number) => {
  let options =
    "fdkjfkdjlfjdkfjldsjfkdjfkldjfkldjfakfjlajfdkjflksdjfkldjfkldjk";
  let length = options.length;
  let result = "";
  for (let i = 0; i < len; i++) {
    result += options[Math.floor(Math.random() * length)];
  }
  return result;
};
