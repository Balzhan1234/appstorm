import React from "react";
import { AuthScreen } from "./AuthScreen";

export default function PasswordSuccessScreen(props: any) {
    return <AuthScreen {...props} kind="PasswordSuccess" />;
}
