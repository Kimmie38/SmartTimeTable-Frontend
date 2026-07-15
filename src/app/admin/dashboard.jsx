import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import {
  CalendarClock,
  ClipboardList,
  History,
  LogOut,
  ChevronRight,
  Activity,
  CheckCircle2,
  Hourglass,
  UploadCloud,
} from "lucide-react-native";
import { useAppStore } from "@/utils/appStore";
import { colors, font, getTodayName, formatFullDate, WEEKDAYS } from "@/utils/theme";
import Logo, { BrandWordmark } from "@/components/ui/Logo";
import { Card } from "@/components/ui/UI";

export default function AdminDashboard() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { timetable, history, tests, logoutAdmin, adminUser } = useAppStore();

  const today = getTodayName();
  const todaysLectures = WEEKDAYS.includes(today) ? timetable[today] || [] : [];
  const ongoing = todaysLectures.filter((l) => l.status === "Ongoing").length;
  const pending = todaysLectures.filter((l) => l.status === "Pending").length;

  const handleLogout = () => {
    logoutAdmin();
    router.replace("/(auth)/login");
  };

  const StatCard = ({ icon: Icon, label, value, tint, bg }) => (
    <Card style={{ flex: 1, paddingVertical: 16 }}>
      <View
        style={{
          width: 34,
          height: 34,
          borderRadius: 10,
          backgroundColor: bg,
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <Icon size={16} color={tint} />
      </View>
      <Text style={{ fontSize: 22, fontFamily: font.bold, color: colors.ink }}>{value}</Text>
      <Text style={{ fontSize: 11.5, fontFamily: font.regular, color: colors.muted, marginTop: 2 }}>{label}</Text>
    </Card>
  );

  const ActionRow = ({ icon: Icon, title, subtitle, onPress, tint, bg }) => (
    <TouchableOpacity onPress={onPress} activeOpacity={0.75}>
      <Card style={{ flexDirection: "row", alignItems: "center", marginBottom: 14 }}>
        <View
          style={{
            width: 46,
            height: 46,
            borderRadius: 14,
            backgroundColor: bg,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 14,
          }}
        >
          <Icon size={21} color={tint} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 15, fontFamily: font.semibold, color: colors.ink }}>{title}</Text>
          <Text style={{ fontSize: 12.5, fontFamily: font.regular, color: colors.muted, marginTop: 2 }}>
            {subtitle}
          </Text>
        </View>
        <ChevronRight size={18} color={colors.faint} />
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="light" />
      <View
        style={{
          backgroundColor: colors.primaryDarker,
          paddingTop: insets.top + 16,
          paddingBottom: 28,
          paddingHorizontal: 24,
          borderBottomLeftRadius: 24,
          borderBottomRightRadius: 24,
        }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12, flex: 1, minWidth: 0, marginRight: 12 }}>
            <Logo size="sm" />
            <View style={{ flex: 1, minWidth: 0 }}>
              <BrandWordmark align="left" light />
            </View>
          </View>
          <TouchableOpacity
            onPress={handleLogout}
            style={{
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: "rgba(255,255,255,0.1)",
              justifyContent: "center",
              alignItems: "center",
              flexShrink: 0,
            }}
          >
            <LogOut size={17} color={colors.white} />
          </TouchableOpacity>
        </View>

        <View style={{ marginTop: 22 }}>
          <Text style={{ fontSize: 11, fontFamily: font.semibold, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: 1 }}>
            {formatFullDate()}
          </Text>
          <Text style={{ fontSize: 22, fontFamily: font.bold, color: colors.white, marginTop: 4 }}>
            Computer Science Overview
          </Text>
          {adminUser?.fullName ? (
            <Text style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontFamily: font.regular, marginTop: 4 }}>
              Signed in as {adminUser.fullName}
              {adminUser.title ? ` · ${adminUser.title}` : ""}
              {adminUser.roles?.includes("student") ? " · Student & Admin" : ""}
            </Text>
          ) : null}
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 60 }}>
        <View style={{ flexDirection: "row", gap: 12, marginTop: -30, marginBottom: 24 }}>
          <StatCard icon={Activity} label="Ongoing now" value={ongoing} tint={colors.success} bg={colors.successBg} />
          <StatCard icon={Hourglass} label="Pending today" value={pending} tint={colors.warning} bg={colors.warningBg} />
          <StatCard icon={CheckCircle2} label="Completed" value={history.length} tint={colors.info} bg={colors.infoBg} />
        </View>

        <Text style={{ fontSize: 12, fontFamily: font.semibold, color: colors.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>
          Manage
        </Text>

        <ActionRow
          icon={UploadCloud}
          title="Upload Timetable"
          subtitle="Add courses to the weekly schedule"
          tint={colors.primary}
          bg={colors.primaryLight}
          onPress={() => router.push("/admin/upload-timetable")}
        />
        <ActionRow
          icon={CalendarClock}
          title="Manage Lectures"
          subtitle="Start, cancel, or complete today's classes"
          tint={colors.success}
          bg={colors.successBg}
          onPress={() => router.push("/admin/lectures")}
        />
        <ActionRow
          icon={ClipboardList}
          title="Tests & Exams"
          subtitle="Upload upcoming assessments"
          tint={colors.accentDark}
          bg={colors.accentSoft}
          onPress={() => router.push("/admin/tests")}
        />
        <ActionRow
          icon={History}
          title="Attendance History"
          subtitle={`${history.length} completed record${history.length === 1 ? "" : "s"}`}
          tint={colors.info}
          bg={colors.infoBg}
          onPress={() => router.push("/admin/lectures")}
        />
      </ScrollView>
    </View>
  );
}
