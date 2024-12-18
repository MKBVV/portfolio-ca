import React from "react";
import GiphyViewer from "../components/GiphyViewer";
import '../styling/GiphyViewer.scss';

const GiphyViewerPage = () => {
  return (
    <div className="giphy-viewer-page">
      <h2 className="page-title"></h2>
      <GiphyViewer />
    </div>
  );
};

export default GiphyViewerPage;
