import React from "react";
import { AuthScreen } from "./AuthScreen";

export default function LoginScreen(props: any) {
    return <AuthScreen {...props} kind="Login" />;
}
