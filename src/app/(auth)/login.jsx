import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Hash, Lock, ShieldCheck } from "lucide-react-native";
import KeyboardAvoidingAnimatedView from "@/components/KeyboardAvoidingAnimatedView";
import Logo, { BrandWordmark } from "@/components/ui/Logo";
import { TextField } from "@/components/ui/Field";
import { PrimaryButton } from "@/components/ui/UI";
import { colors, font } from "@/utils/theme";
import { useAppStore } from "@/utils/appStore";

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { loginStudent } = useAppStore();
  const [matricNumber, setMatricNumber] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setError("");
    if (!matricNumber.trim() || !password) {
      setError("Enter your matric number and password.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const res = loginStudent(matricNumber, password);
      setLoading(false);
      if (res.ok) {
        router.replace("/(tabs)/home");
      } else {
        setError(res.error);
      }
    }, 400);
  };

  return (
    <KeyboardAvoidingAnimatedView style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 32,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 24,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ alignItems: "center", marginBottom: 36 }}>
          <Logo size="md" />
          <View style={{ marginTop: 14 }}>
            <BrandWordmark />
          </View>
        </View>

        <View style={{ marginBottom: 28 }}>
          <Text style={{ fontSize: 26, fontFamily: font.bold, color: colors.ink, letterSpacing: -0.5 }}>
            Welcome back
          </Text>
          <Text style={{ fontSize: 14.5, color: colors.muted, fontFamily: font.regular, marginTop: 6 }}>
            Sign in with your matric number to view your lecture schedule.
          </Text>
        </View>

        <View style={{ gap: 18 }}>
          <TextField
            label="Matric Number"
            icon={Hash}
            value={matricNumber}
            onChangeText={setMatricNumber}
            placeholder="U12/CSC/1001"
            autoCapitalize="characters"
          />
          <TextField
            label="Password"
            icon={Lock}
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secure
          />
        </View>

        {error ? (
          <Text style={{ color: colors.danger, fontSize: 13, fontFamily: font.medium, marginTop: 14 }}>
            {error}
          </Text>
        ) : null}

        <TouchableOpacity style={{ alignSelf: "flex-end", marginTop: 14 }}>
          <Text style={{ fontSize: 13.5, color: colors.primary, fontFamily: font.medium }}>
            Forgot password?
          </Text>
        </TouchableOpacity>

        <PrimaryButton label="Sign In" onPress={handleLogin} loading={loading} style={{ marginTop: 28 }} />

        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 24 }}>
          <Text style={{ color: colors.muted, fontFamily: font.regular, fontSize: 14 }}>
            New student?{" "}
          </Text>
          <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
            <Text style={{ color: colors.primary, fontFamily: font.semibold, fontSize: 14 }}>
              Create an account
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ flex: 1 }} />

        <TouchableOpacity
          onPress={() => router.push("/admin/login")}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            alignSelf: "center",
            marginTop: 28,
            paddingVertical: 10,
            paddingHorizontal: 18,
            backgroundColor: colors.accentSoft,
            borderRadius: 999,
            borderWidth: 1,
            borderColor: colors.accentLight,
          }}
        >
          <ShieldCheck size={14} color={colors.accentDark} />
          <Text style={{ fontSize: 12.5, color: colors.accentDark, fontFamily: font.semibold }}>
            Staff / Admin Portal
          </Text>
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 11,
            color: colors.faint,
            fontFamily: font.regular,
            textAlign: "center",
            marginTop: 16,
          }}
        >
          Demo login · U12/CSC/1001 · password123
        </Text>
      </ScrollView>
    </KeyboardAvoidingAnimatedView>
  );
}
