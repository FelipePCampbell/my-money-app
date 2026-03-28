import Grid from "../layout/grid";

function LabelAndInput({
  cols,
  label,
  name,
  placeholder,
  readOnly,
  type,
  register,
}) {
  return (
    <Grid cols={cols}>
      <div className="form-group">
        <label htmlFor={name}>{label}</label>
        <input
          {...register(name)}
          className="form-control"
          placeholder={placeholder}
          readOnly={readOnly}
          type={type}
        />
      </div>
    </Grid>
  );
}

export default LabelAndInput;
