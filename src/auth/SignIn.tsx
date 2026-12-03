import { GitHubSignInButton } from "@firebase-oss/ui-react";
import { useContext } from "react";
import { AuthContext } from "./AuthWrapper";

export default function SignIn() {
  const auth = useContext(AuthContext);

  return (
    <div className="inline-flex">
      <GitHubSignInButton
        onSignIn={(user) => {
          console.log("er");
          auth.setUser(user.user);
        }}
        themed
      />
    </div>
  );
}
