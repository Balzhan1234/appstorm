import React from "react";
import { AuthScreen } from "./AuthScreen";

export default function SplashScreen(props: any) {
    return <AuthScreen {...props} kind="Splash" />;
}
