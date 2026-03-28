function Grid({ cols = "12", children }) {
  const toCssClasses = (numbers) => {
    const colsArray = numbers ? numbers.split(" ") : [];
    let classes = "";

    if (colsArray[0]) classes += `col-${colsArray[0]} `;
    if (colsArray[1]) classes += `col-md-${colsArray[1]} `;
    if (colsArray[2]) classes += `col-lg-${colsArray[2]} `;
    if (colsArray[3]) classes += `col-xl-${colsArray[3]} `;

    return classes.trim();
  };

  const gridClasses = toCssClasses(cols);

  return <div className={gridClasses}>{children}</div>;
}

export default Grid;
