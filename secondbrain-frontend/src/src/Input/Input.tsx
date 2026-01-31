interface InputProps {
  value:string
  placeholder: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
const Input = ({ value, onChange, placeholder }: InputProps) => {
  return (
    <div>
      <input
        value={value}
        placeholder={placeholder}
        type={"text"}
        className="px-4 py-2 border rounded-md outline-none mt-2 "
        onChange={onChange}
      />
    </div>
  );
};

export default Input;
