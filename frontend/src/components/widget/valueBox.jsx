import Grid from "../layout/grid.jsx";

function ValueBox({ cols, color, value, text, icon }) {
  return (
    <Grid cols={cols}>
      <div className={`small-box bg-${color} text-white`}>
        <div className="inner">
          <h3>{value}</h3>
          <p>{text}</p>
        </div>
        <div className="icon">{icon}</div>
      </div>
    </Grid>
  );
}

export default ValueBox;
