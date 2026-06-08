import React from "react";

function Note(props) {
  function delHandler() {
    props.deleteContent(props.idx);
  }

  return (
    <div className="note">
      <h1>{props.title}</h1>
      <p>{props.content}</p>
      <button onClick={delHandler}>DELETE</button>
    </div>
  );
}

export default Note;
