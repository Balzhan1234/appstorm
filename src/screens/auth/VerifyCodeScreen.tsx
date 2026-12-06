import React from "react";
import { AuthScreen } from "./AuthScreen";

export default function VerifyCodeScreen(props: any) {
    return <AuthScreen {...props} kind="VerifyCode" />;
}
