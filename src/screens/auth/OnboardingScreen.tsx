import React from "react";
import { AuthScreen } from "./AuthScreen";

export default function OnboardingScreen(props: any) {
    return <AuthScreen {...props} kind="Onboarding" />;
}
