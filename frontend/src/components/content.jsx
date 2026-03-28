function Content({ children }) {
  return (
    <section className="content">
      <div className="container-fluid">
        <div className="row">{children}</div>
      </div>
    </section>
  );
}

export default Content;
