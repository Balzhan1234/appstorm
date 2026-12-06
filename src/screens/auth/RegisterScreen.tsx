import React from "react";
import { AuthScreen } from "./AuthScreen";

export default function RegisterScreen(props: any) {
    return <AuthScreen {...props} kind="Register" />;
}
