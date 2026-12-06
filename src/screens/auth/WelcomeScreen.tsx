import React from "react";
import { AuthScreen } from "./AuthScreen";

export default function WelcomeScreen(props: any) {
    return <AuthScreen {...props} kind="Welcome" />;
}
