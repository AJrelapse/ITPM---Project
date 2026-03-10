import React from "react";
import { useLocation } from "react-router-dom";
import PotatoresultDisplay from "../components/potatoResult";

const PotatoResultPage = () => {
  const location = useLocation();
  const result = location.state?.result;

  return (
    <PotatoresultDisplay result={result} />
  );
};

export default PotatoResultPage;
