import { Redirect, Slot, Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="login"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
