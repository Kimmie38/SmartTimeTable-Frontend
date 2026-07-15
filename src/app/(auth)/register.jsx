import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft, User, Mail, Hash, Lock, Building2 } from "lucide-react-native";
import KeyboardAvoidingAnimatedView from "@/components/KeyboardAvoidingAnimatedView";
import { TextField, LockedField, ChipSelect } from "@/components/ui/Field";
import { PrimaryButton } from "@/components/ui/UI";
import { colors, font } from "@/utils/theme";
import { useAppStore } from "@/utils/appStore";
import { DEPARTMENT, LEVELS, SEMESTERS } from "@/utils/mockData";

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { registerStudent } = useAppStore();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [matricNumber, setMatricNumber] = useState("");
  const [level, setLevel] = useState("100");
  const [semester, setSemester] = useState(SEMESTERS[0]);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    setError("");
    if (!fullName.trim() || !email.trim() || !matricNumber.trim() || !password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const res = registerStudent({
        fullName: fullName.trim(),
        email: email.trim(),
        matricNumber: matricNumber.trim(),
        level,
        semester,
        password,
      });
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
      <View
        style={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          paddingBottom: 12,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ChevronLeft size={20} color={colors.ink} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 24,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ marginBottom: 24 }}>
          <Text style={{ fontSize: 26, fontFamily: font.bold, color: colors.ink, letterSpacing: -0.5 }}>
            Create your account
          </Text>
          <Text style={{ fontSize: 14.5, color: colors.muted, fontFamily: font.regular, marginTop: 6 }}>
            Register as a Computer Science student to get your personalized timetable.
          </Text>
        </View>

        <View style={{ gap: 18 }}>
          <TextField
            label="Full Name"
            icon={User}
            value={fullName}
            onChangeText={setFullName}
            placeholder="e.g. John Doe"
            autoCapitalize="words"
          />
          <TextField
            label="Email Address"
            icon={Mail}
            value={email}
            onChangeText={setEmail}
            placeholder="student@university.edu"
            keyboardType="email-address"
          />
          <TextField
            label="Matric Number"
            icon={Hash}
            value={matricNumber}
            onChangeText={setMatricNumber}
            placeholder="U12/CSC/1001"
            autoCapitalize="characters"
          />
          <LockedField label="Department" icon={Building2} value={DEPARTMENT} />
          <ChipSelect label="Level" options={LEVELS} value={level} onChange={setLevel} />
          <ChipSelect label="Semester" options={SEMESTERS} value={semester} onChange={setSemester} />
          <TextField
            label="Password"
            icon={Lock}
            value={password}
            onChangeText={setPassword}
            placeholder="Minimum 6 characters"
            secure
          />
          <TextField
            label="Confirm Password"
            icon={Lock}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Re-enter password"
            secure
          />
        </View>

        {error ? (
          <Text style={{ color: colors.danger, fontSize: 13, fontFamily: font.medium, marginTop: 16 }}>
            {error}
          </Text>
        ) : null}

        <PrimaryButton label="Create Account" onPress={handleRegister} loading={loading} style={{ marginTop: 28 }} />

        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20 }}>
          <Text style={{ color: colors.muted, fontFamily: font.regular, fontSize: 14 }}>
            Already have an account?{" "}
          </Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={{ color: colors.primary, fontFamily: font.semibold, fontSize: 14 }}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingAnimatedView>
  );
}
