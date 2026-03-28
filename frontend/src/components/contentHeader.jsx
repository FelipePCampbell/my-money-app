function ContentHeader({ title, small }) {
  return (
    <section className="content-header mb-3">
      <h1 className="h3">
        {title}{" "}
        <small className="fs-6 text-muted fw-normal ms-2">{small}</small>
      </h1>
    </section>
  );
}

export default ContentHeader;
