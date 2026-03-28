function Input({ register, name, placeholder, readOnly, type = "text" }) {
  return (
    <input
      {...register(name)}
      className="form-control"
      placeholder={placeholder}
      readOnly={readOnly}
      type={type}
    />
  );
}

export default Input;
