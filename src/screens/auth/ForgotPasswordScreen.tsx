import React from "react";
import { AuthScreen } from "./AuthScreen";

export default function ForgotPasswordScreen(props: any) {
    return <AuthScreen {...props} kind="ForgotPassword" />;
}
