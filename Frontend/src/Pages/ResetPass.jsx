import React, { memo } from "react";
import HeaderCom from "../components/HeaderCom";
import AuthCom from "../components/AuthCom";

const ResetPass = memo(() => (
  <>
    <HeaderCom />
    <div className="main">
      <AuthCom defaultTab="reset" />
    </div>
  </>
));

export default ResetPass;
