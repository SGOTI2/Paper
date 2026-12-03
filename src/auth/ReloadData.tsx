import { Button } from "@firebase-oss/ui-react";
import { useContext, useState } from "react";
import { AuthContext } from "./AuthWrapper";

export default function ReloadData() {
  const auth = useContext(AuthContext);
  const [working, setWorking] = useState(false);

  return (
    <div className="inline-flex">
      <Button
        onClick={async () => {
          setWorking(true);
          await auth.forceDataReload();
          if (auth.user) {
            const token = await auth.user?.getIdTokenResult(true);
            auth.setClaims(token.claims);
          }
          await new Promise((r) => setTimeout(r, 3000)); // Anti-spam
          setWorking(false);
        }}
        className="w-fit"
        disabled={working}
      >
        {working ? "Working" : "Refresh User Data Cache"}
      </Button>
    </div>
  );
}
