import React from "react";

export default function ProgressBar({ percent }) {
  return (
    <div className="progress-row">
      <div className="progress-label">Progress: {percent}%</div>
      <div className="progress">
        <div className="progress-bar" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
