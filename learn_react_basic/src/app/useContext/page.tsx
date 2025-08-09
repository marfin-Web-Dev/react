import React from "react";
import SnackProvider from "./components/snackProvider";

import SnackList from "./components/SnackList";

export default function SnackPage() {
  return (
    <SnackProvider>
      <div>
        <h1>
          🍽️ Welcome to the snack app where here is the list for your favorite
          snack
        </h1>
        <SnackList />
      </div>
    </SnackProvider>
  );
}
