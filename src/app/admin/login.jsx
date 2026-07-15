import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft, UserCog, Lock } from "lucide-react-native";
import KeyboardAvoidingAnimatedView from "@/components/KeyboardAvoidingAnimatedView";
import Logo from "@/components/ui/Logo";
import { TextField } from "@/components/ui/Field";
import { PrimaryButton } from "@/components/ui/UI";
import { colors, font } from "@/utils/theme";
import { useAppStore } from "@/utils/appStore";

export default function AdminLoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { loginAdmin } = useAppStore();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setError("");
    if (!username.trim() || !password) {
      setError("Enter your admin username and password.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const res = loginAdmin(username, password);
      setLoading(false);
      if (res.ok) {
        router.replace("/admin/dashboard");
      } else {
        setError(res.error);
      }
    }, 400);
  };

  return (
    <KeyboardAvoidingAnimatedView style={{ flex: 1, backgroundColor: colors.primaryDarker }}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 24,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: "rgba(255,255,255,0.1)",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <ChevronLeft size={20} color={colors.white} />
        </TouchableOpacity>

        <View style={{ alignItems: "center", marginBottom: 32, marginTop: 20 }}>
          <Logo size="lg" />
          <Text style={{ fontSize: 22, fontFamily: font.bold, color: colors.white, marginTop: 18 }}>
            Admin Portal
          </Text>
          <Text style={{ fontSize: 13.5, color: "rgba(255,255,255,0.7)", fontFamily: font.regular, marginTop: 6, textAlign: "center" }}>
            Manage lectures, attendance history and assessments{"\n"}for the Computer Science department.
          </Text>
        </View>

        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: 20,
            padding: 24,
          }}
        >
          <View style={{ gap: 18 }}>
            <TextField label="Staff ID / Matric Number" icon={UserCog} value={username} onChangeText={setUsername} placeholder="ADM/CSC/001" autoCapitalize="characters" />
            <TextField label="Password" icon={Lock} value={password} onChangeText={setPassword} placeholder="••••••••" secure />
          </View>

          {error ? (
            <Text style={{ color: colors.danger, fontSize: 13, fontFamily: font.medium, marginTop: 14 }}>
              {error}
            </Text>
          ) : null}

          <PrimaryButton label="Sign In to Dashboard" onPress={handleLogin} loading={loading} style={{ marginTop: 24 }} />
        </View>

        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20 }}>
          <Text style={{ color: "rgba(255,255,255,0.7)", fontFamily: font.regular, fontSize: 14 }}>
            New administrator?{" "}
          </Text>
          <TouchableOpacity onPress={() => router.push("/admin/signup")}>
            <Text style={{ color: colors.accent, fontFamily: font.semibold, fontSize: 14 }}>Create an account</Text>
          </TouchableOpacity>
        </View>

        <Text style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: font.regular, textAlign: "center", marginTop: 16 }}>
          Demo login · ADM/CSC/001 · admin123
        </Text>
      </ScrollView>
    </KeyboardAvoidingAnimatedView>
  );
}
