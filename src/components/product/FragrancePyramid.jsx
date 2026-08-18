function FragrancePyramid({ topNotes, heartNotes, baseNotes }) {
  return (
    <div className="fragrance-pyramid">
      <h3 className="mb-4">هرم بویایی</h3>
      <div className="row g-3">
        <div className="col-md-4"><div className="note-card"><i className="bi bi-brightness-high"></i><h4>نت ابتدایی</h4><p>{topNotes}</p></div></div>
        <div className="col-md-4"><div className="note-card"><i className="bi bi-flower1"></i><h4>نت میانی</h4><p>{heartNotes}</p></div></div>
        <div className="col-md-4"><div className="note-card"><i className="bi bi-gem"></i><h4>نت پایه</h4><p>{baseNotes}</p></div></div>
      </div>
    </div>
  );
}
export default FragrancePyramid;
